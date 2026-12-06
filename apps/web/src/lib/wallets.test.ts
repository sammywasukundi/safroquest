import { afterEach, describe, expect, it, vi } from 'vitest';
import { generatePhrase, signArbitrary, verifyArbitrary, walletFromPhrase } from '@safroquest/shared';
import { connectInjected } from './wallets.ts';

/** Fake browser wallets that behave like the ones seen in the field. */
function fakeWallet(opts: { accepts: string[]; knownAfterSuggest?: boolean; rejectEnable?: boolean }) {
  const w = walletFromPhrase(generatePhrase(12));
  let suggested = false;
  const calls = { enable: [] as string[], suggest: 0 };
  const refuse = (cid: string, prefix: string) => new Error(`${prefix}: chain "${cid}" is not supported. This wallet only supports "${opts.accepts[0]}".`);
  const api = {
    async enable(cid: string) {
      calls.enable.push(cid);
      if (opts.rejectEnable) throw new Error('Request rejected');
      if (opts.knownAfterSuggest) { if (!suggested) throw new Error(`There is no chain info for ${cid}`); return; }
      if (!opts.accepts.includes(cid)) throw refuse(cid, 'enable');
    },
    async experimentalSuggestChain(info: { chainId: string }) {
      calls.suggest++;
      if (!opts.knownAfterSuggest) throw refuse(info.chainId, 'experimentalSuggestChain');
      suggested = true;
    },
    async getKey() { return { bech32Address: w.address }; },
    async signArbitrary(_cid: string, signer: string, data: string) { return signArbitrary(w.privateKey, signer, data); },
  };
  return { api, w, calls };
}

const setWindow = (props: Record<string, unknown>) => vi.stubGlobal('window', props);
afterEach(() => vi.unstubAllGlobals());

describe('injected wallet adapters', () => {
  it('EightSaf: uses safrochain-1, never suggests a chain, and signs a verifiable message', async () => {
    const f = fakeWallet({ accepts: ['safrochain-1'] });
    setWindow({ eightsaf: f.api });
    const s = await connectInjected('eightsaf');
    expect(s.address).toBe(f.w.address);
    expect(f.calls.enable[0]).toBe('safrochain-1');
    expect(f.calls.suggest).toBe(0);
    const sig = await s.sign('SafroQuest sign-in\nNonce: 1');
    expect(verifyArbitrary({ signer: s.address, message: 'SafroQuest sign-in\nNonce: 1', pubKey: sig.pub_key.value, signature: sig.signature })).toBe(true);
  });

  it('follows the chain a wallet says it supports (the error our tester saw)', async () => {
    const f = fakeWallet({ accepts: ['some-other-chain-9'] });
    setWindow({ keplr: f.api });
    const s = await connectInjected('keplr');
    expect(f.calls.enable).toContain('some-other-chain-9');
    expect(s.address).toBe(f.w.address);
  });

  it('Keplr-style: suggests the chain when the wallet does not know it, then enables it', async () => {
    const f = fakeWallet({ accepts: [], knownAfterSuggest: true });
    setWindow({ keplr: f.api });
    const s = await connectInjected('keplr');
    expect(f.calls.suggest).toBe(1);
    expect(s.address).toBe(f.w.address);
  });

  it('stops at once when the user rejects, without trying other chains', async () => {
    const f = fakeWallet({ accepts: ['safrochain-1'], rejectEnable: true });
    setWindow({ eightsaf: f.api });
    await expect(connectInjected('eightsaf')).rejects.toMatchObject({ code: 'rejected' });
    expect(f.calls.enable).toHaveLength(1);
  });

  it('reports a missing extension', async () => {
    setWindow({});
    await expect(connectInjected('eightsaf')).rejects.toMatchObject({ code: 'not_installed' });
  });
});
