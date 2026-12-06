# Wallets

SafroQuest signs players in by asking their wallet to sign a short text (ADR-036 `signArbitrary`). Nothing is broadcast, no fee is paid.

| Wallet | How it connects | Chain ID used | Status |
|---|---|---|---|
| SafroQuest wallet (embedded) | Local key from a 12 or 24-word phrase, encrypted by your PIN | n/a | Tested (unit + browser) |
| Keplr | `window.keplr`, chain suggested if unknown | `safro-testnet-1` | Signature code checked against Keplr's library; extension flow not tested |
| Leap | `window.leap`, same as Keplr | `safro-testnet-1` | Same API as Keplr; extension flow not tested |
| Cosmostation | `window.cosmostation.providers.keplr` | `safro-testnet-1` | Extension flow not tested |
| **EightSaf** | `window.eightsaf` (extension) | `safrochain-1` (see below) | **Works** (extension, tested by the author). It refused `safrochain-testnet-1`; the adapter now uses `safrochain-1` |
| **Zunia** | `@zunialab/sdk-web`: extension, or phone pairing with a QR code | `safro-testnet-1` | Signature code checked against Zunia's own verifier (automated test); extension and phone not tested |

Full results and a manual test protocol: [WALLET-VERIFICATION.md](WALLET-VERIFICATION.md).

## Field report: EightSaf

First real test (author, December 2026) failed with: `experimentalSuggestChain: chain "safrochain-testnet-1" is not supported. This wallet only supports "safrochain-1".`

What it means: through its dApp API, this EightSaf version only accepts the mainnet chain ID `safrochain-1` and refuses chain suggestions, even though its store listing documents a testnet.
Sign-in is an off-chain ADR-036 signature (empty `chain_id`, no transaction), so signing under `safrochain-1` moves no funds and gives the same address (same key, same `addr_safro` prefix).

Fix: the adapter tries `safrochain-1` first, never suggests a chain to EightSaf, falls back to the testnet ID, and follows any chain the wallet names in an "only supports" error. It is covered by tests against fake wallets (`apps/web/src/lib/wallets.test.ts`), which reproduce the exact error. The author re-tested the real extension after the fix: sign-in passes.

## Things to verify with the real wallets

1. **Chain IDs.** EightSaf lists testnet as `safrochain-testnet-1` with RPC chain ID `safro-testnet-1`. Keplr-style wallets need the ID the RPC node reports. Both are set in `packages/shared/src/chain.ts` and `apps/web/src/lib/wallets.ts`.
2. **EightSaf API.** The Interchain Kit adapter for EightSaf uses the same Keplr-style methods, so our adapter should work. If it does not, `@interchain-kit/eightsaf-extension` is the fallback to integrate.
3. **Zunia.** Phone pairing needs the chain registered in Zunia. The extension can add chains; the phone cannot.
4. **Validator and consensus prefixes** used when suggesting the chain to Keplr/Leap follow the usual `addr_safrovaloper` pattern and are unconfirmed. Only the account prefix `addr_safro` comes from the Safrochain docs.
5. **HD coin type** is assumed to be 118.

## Embedded wallet and 12 vs 24 words

The player chooses 12 words (128-bit entropy, easier to copy) or 24 words (256-bit). EightSaf documents a 24-word phrase; whether it imports 12 words is **not verified**. Recommend 24 words to players who plan to import their phrase into EightSaf.

## Security notes

- The phrase is generated in the browser, shown once, and stored only as an AES-256-GCM ciphertext under a key derived from the PIN (PBKDF2-SHA256, 600,000 rounds).
- A 6-digit PIN is weak against someone who copies your browser storage: choose a longer passphrase when possible. Keep only testnet or game value in the embedded wallet.
- Wrong PINs: pause after 5, local vault erased after 10 (restore with the phrase).
