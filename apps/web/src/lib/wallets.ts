import { CHAIN, signArbitrary, walletFromPhrase, type StdSignature } from '@safroquest/shared';

export type WalletId = 'keplr' | 'leap' | 'cosmostation' | 'eightsaf' | 'zunia';

export interface Signer {
  kind: string;
  address: string;
  sign(message: string): Promise<StdSignature>;
}

export class WalletError extends Error {
  constructor(public code: 'not_installed' | 'unsupported' | 'rejected' | 'failed', msg = '') { super(msg || code); }
}

export const WALLETS: { id: WalletId; name: string; installUrl: string }[] = [
  { id: 'keplr', name: 'Keplr', installUrl: 'https://www.keplr.app/download' },
  { id: 'leap', name: 'Leap', installUrl: 'https://www.leapwallet.io/download' },
  { id: 'cosmostation', name: 'Cosmostation', installUrl: 'https://www.cosmostation.io/products/cosmostation_extension' },
  { id: 'eightsaf', name: 'EightSaf', installUrl: 'https://chromewebstore.google.com/detail/eightsaf-wallet/hpemogcffkhcoegjbphljmbjepibnpjj' },
  { id: 'zunia', name: 'Zunia', installUrl: 'https://zunialab.com' },
];

/** Embedded wallet: signs locally with the key derived from the secret phrase. */
export function embeddedSigner(phrase: string): Signer {
  const w = walletFromPhrase(phrase);
  return { kind: 'embedded', address: w.address, sign: async (m) => signArbitrary(w.privateKey, w.address, m) };
}

// --- injected (Keplr-compatible) wallets -------------------------------------
interface KeplrLike {
  enable(chainId: string): Promise<void>;
  getKey(chainId: string): Promise<{ bech32Address: string }>;
  signArbitrary(chainId: string, signer: string, data: string): Promise<StdSignature>;
  experimentalSuggestChain?(info: unknown): Promise<void>;
}
type Win = Window & { keplr?: KeplrLike; leap?: KeplrLike; eightsaf?: KeplrLike; cosmostation?: { providers?: { keplr?: KeplrLike } } };

const injected = (id: WalletId): KeplrLike | undefined => {
  const w = window as Win;
  if (id === 'keplr') return w.keplr;
  if (id === 'leap') return w.leap;
  if (id === 'eightsaf') return w.eightsaf;
  if (id === 'cosmostation') return w.cosmostation?.providers?.keplr;
  return undefined;
};

export const isInstalled = (id: WalletId): boolean => (id === 'zunia' ? true : !!injected(id));

/**
 * Chain IDs to try per wallet, in order.
 * - Keplr, Leap, Cosmostation: the ID reported by the RPC node (suggested to the wallet if unknown).
 * - EightSaf: tested by the author, its dApp API only accepts "safrochain-1" and refuses suggestions
 *   ("This wallet only supports safrochain-1"). Sign-in uses an off-chain ADR-036 signature with an empty chain_id,
 *   so signing under the mainnet ID moves no funds and yields the same address (same key, same addr_safro prefix).
 *   The testnet ID is kept as a fallback in case a later version supports it.
 */
const chainCandidates = (id: WalletId): string[] =>
  id === 'eightsaf' ? ['safrochain-1', CHAIN.testnet.walletChainId] : [CHAIN.testnet.rpcChainId];

const chainInfo = () => {
  const cur = { coinDenom: CHAIN.display, coinMinimalDenom: CHAIN.denom, coinDecimals: CHAIN.decimals };
  const p = CHAIN.prefix;
  return {
    chainId: CHAIN.testnet.rpcChainId, chainName: 'Safrochain Testnet', rpc: CHAIN.testnet.rpc, rest: CHAIN.testnet.rest,
    bip44: { coinType: 118 }, // to confirm
    bech32Config: { // validator and consensus prefixes follow the usual pattern and are to confirm
      bech32PrefixAccAddr: p, bech32PrefixAccPub: `${p}pub`, bech32PrefixValAddr: `${p}valoper`,
      bech32PrefixValPub: `${p}valoperpub`, bech32PrefixConsAddr: `${p}valcons`, bech32PrefixConsPub: `${p}valconspub`,
    },
    currencies: [cur], stakeCurrency: cur,
    feeCurrencies: [{ ...cur, gasPriceStep: { low: 0.05, average: 0.05, high: 0.1 } }],
  };
};

const mapError = (e: unknown): WalletError => {
  if (e instanceof WalletError) return e;
  const msg = e instanceof Error ? e.message : String(e);
  if (/reject|denied|declin|cancel/i.test(msg)) return new WalletError('rejected', msg);
  return new WalletError('failed', msg);
};

const isReject = (e: unknown) => /reject|denied|declin|cancel/i.test(String((e as Error)?.message ?? ''));
/** Some wallets say which chain they accept: 'This wallet only supports "safrochain-1"'. */
const supportedHint = (e: unknown): string | undefined => /only supports "([^"]+)"/.exec(String((e as Error)?.message ?? ''))?.[1];

async function openChain(w: KeplrLike, id: WalletId, chainId: string): Promise<string> {
  try {
    await w.enable(chainId);
  } catch (first) {
    // Ask the wallet directly first. Only if it does not know the chain do we suggest it, then retry.
    // EightSaf is never asked: it uses the network chosen in the extension and refuses suggestions.
    if (isReject(first) || id === 'eightsaf' || !w.experimentalSuggestChain) throw first;
    await w.experimentalSuggestChain({ ...chainInfo(), chainId });
    await w.enable(chainId);
  }
  return (await w.getKey(chainId)).bech32Address;
}

export async function connectInjected(id: Exclude<WalletId, 'zunia'>): Promise<Signer> {
  const w = injected(id);
  if (!w) throw new WalletError('not_installed');
  if (typeof w.signArbitrary !== 'function' || typeof w.getKey !== 'function') throw new WalletError('unsupported');
  const queue = [...chainCandidates(id)];
  const tried = new Set<string>();
  let last: unknown;
  while (queue.length) {
    const chainId = queue.shift()!;
    if (tried.has(chainId)) continue;
    tried.add(chainId);
    try {
      const address = await openChain(w, id, chainId);
      return { kind: id, address, sign: (m) => w.signArbitrary(chainId, address, m).catch((e: unknown) => { throw mapError(e); }) };
    } catch (e) {
      last = e;
      if (isReject(e)) break; // the user said no: do not keep asking
      const hint = supportedHint(e);
      if (hint) queue.unshift(hint);
    }
  }
  throw mapError(last);
}

const zuniaChain = () => ({
  chainId: CHAIN.testnet.rpcChainId, chainName: 'Safrochain Testnet', rpc: CHAIN.testnet.rpc, rest: CHAIN.testnet.rest,
  bip44: { coinType: 118 }, bech32Config: { bech32PrefixAccAddr: CHAIN.prefix },
  currencies: [{ coinDenom: CHAIN.display, coinMinimalDenom: CHAIN.denom, coinDecimals: CHAIN.decimals }],
});

// --- Zunia (extension or phone pairing through @zunialab/sdk-web) ---------------
export async function connectZunia(
  mode: 'extension' | 'qr',
  hooks: { onPairing?: (uri: string) => void; onCode?: (code: string) => void } = {},
): Promise<Signer> {
  const { createZuniaSession } = await import('@zunialab/sdk-web');
  const chainId = CHAIN.testnet.rpcChainId;
  const session = createZuniaSession();
  const options = { chains: [chainId], metadata: { name: 'SafroQuest', url: location.origin } };
  try {
    if (mode === 'qr') {
      session.on('pairing', (p) => hooks.onPairing?.(p.uri));
      session.on('verification', (c) => hooks.onCode?.(c));
      await session.connect({ ...options, prefer: 'native-ws', apiBase: 'https://api.zunialab.com' });
    } else if (!(await session.restore(options))) {
      await session.connect({ ...options, prefer: 'extension' });
      // Zunia's registry lists mainnet (safrochain-1). A testnet must be suggested to the extension.
      await session.suggestChain({ ...zuniaChain() }).catch(() => undefined);
    }
    const account = session.accounts[0];
    if (!account) throw new WalletError('failed', 'no account shared');
    return { kind: 'zunia', address: account.address, sign: (m) => session.signArbitrary(chainId, account.address, m) as Promise<StdSignature> };
  } catch (e) {
    if (e && typeof e === 'object' && (e as { code?: string }).code === 'NOT_INSTALLED') throw new WalletError('not_installed');
    throw mapError(e);
  }
}

/** QR code (SVG markup generated by the Zunia SDK) for the phone pairing link. */
export async function qrSvg(text: string): Promise<string> {
  const m = await import('@zunialab/sdk-web');
  return m.renderQrSvg(text, { size: 220, label: 'Zunia' });
}
