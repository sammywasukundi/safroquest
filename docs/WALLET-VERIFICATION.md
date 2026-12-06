# Wallet verification: what is verified, and what is not

Last run: November 2026, in a sandbox with no browser extensions and no access to the Safrochain testnet.

## Verified by code

| # | Check | Method | Result |
|---|---|---|---|
| 1 | Our ADR-036 sign doc has the same bytes as Keplr's | Compared with `makeADR36AminoSignDoc` + `serializeSignDoc` (`@keplr-wallet/cosmos`) on 4 messages: multi-line, unicode, `<>&"` characters, 500 characters | Identical |
| 2 | A signature made by our embedded wallet is accepted by Keplr's verifier | `verifyADR36Amino` | 4 of 4 |
| 3 | A signature made with Keplr's crypto library is accepted by our server | `PrivKeySecp256k1.signDigest32` over the same digest | 4 of 4 |
| 4 | Our address derivation equals Keplr's | hash160 of the public key vs `getCosmosAddress()` | Match |
| 5 | Zunia's own ADR-036 verifier accepts our signatures | `verifyAdr36Signature` from `@zunialab/sdk-core` (enforces low-S), 25 wallets (12 and 24 words) x 4 messages | 100 of 100, sign docs byte-identical 100 of 100. Now an automated test: `packages/shared/src/compat.test.ts` |
| 6 | Our chain definition is a valid Keplr `ChainInfo` | Compiled against `@keplr-wallet/types` | Compiles |

Reproduce check 1 to 4: `npm i --no-save @keplr-wallet/cosmos @keplr-wallet/crypto && npx tsx packages/shared/scripts/crosscheck-keplr.mts`.

## Confirmed from public sources

- **EightSaf** is reached as `window.eightsaf`. The Interchain Kit adapter for EightSaf (hyperweb-io/interchain-kit, pull request 44) wraps it with the generic Cosmos wallet class, which calls Keplr-style methods: `enable`, `getKey`, `signArbitrary`, `experimentalSuggestChain`. This is the same interface SafroQuest uses. The pull request's merge status was not checked.
- **Zunia**: its SDK exposes `signArbitrary(chainId, signer, data)`. Its website lists Safrochain mainnet (`safrochain-1`) and says testnets must be suggested at runtime. Phone pairing cannot add a chain, so the testnet only works through the extension unless the Zunia team adds it.

## Field results

- **EightSaf, first real run:** `experimentalSuggestChain: chain "safrochain-testnet-1" is not supported. This wallet only supports "safrochain-1".` The adapter now signs in under `safrochain-1` (off-chain signature, no funds involved) and is tested against fake wallets that reproduce this error. **Re-tested by the author with the real extension: sign-in passes.**

## Not verified (needs a real extension and network)

- The real popups and prompts of Keplr, Leap, Cosmostation, EightSaf and Zunia (extension and phone).
- The exact shape Zunia expects for a suggested testnet.
- Safrochain testnet endpoints (unreachable from the sandbox), Ledger-backed accounts, HD coin type 118, validator prefixes.
- Whether EightSaf imports a 12-word phrase (its store listing documents 24 words).

## Manual test protocol (about 10 minutes per wallet)

1. Install the wallet and switch it to Safrochain testnet. Start the app (`npm run dev`).
2. Sign up with a new username, "Connect an existing wallet", choose the wallet.
3. Expected: the wallet asks to approve a chain (Keplr, Leap, Zunia) if it does not know it, then shows a text starting with `SafroQuest sign-in`, with `Domain`, `Address`, `Nonce`, `Issued`, `Expires`.
4. Approve: you land on the dashboard. Rejecting shows "You declined the request in your wallet."
5. Sign out, sign in with the same wallet: a different nonce each time, no new username asked.
6. In the browser network tab, `POST /api/auth/verify` returns 200.

| Wallet | Extension tested | Phone tested | Chain ID that worked | Notes |
|---|---|---|---|---|
| Keplr | | n/a | | |
| Leap | | | | |
| Cosmostation | | | | |
| EightSaf | **Works** (extension). First run failed (testnet ID refused: "only supports safrochain-1"); after the fix to `safrochain-1`, sign-in passes | n/a | `safrochain-1` | Dec 2026, confirmed by the author |
| Zunia | | | | |
