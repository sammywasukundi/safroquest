/**
 * Cross-checks our ADR-036 code against Keplr's reference library, in both directions.
 * Run:  npm i --no-save @keplr-wallet/cosmos @keplr-wallet/crypto && npx tsx packages/shared/scripts/crosscheck-keplr.mts
 * Result recorded in docs/WALLET-VERIFICATION.md.
 */
import { createRequire } from 'node:module';
import { Buffer } from 'node:buffer';
import { sha256 } from '@noble/hashes/sha256';
import { bech32 } from '@scure/base';
import { generatePhrase, makeAdr36SignDoc, serializeSignDoc as ours, signArbitrary, verifyArbitrary, walletFromPhrase } from '../src/index.ts';

const require = createRequire(import.meta.url);
const { makeADR36AminoSignDoc, serializeSignDoc, verifyADR36Amino } = require('@keplr-wallet/cosmos');
const { PrivKeySecp256k1, PubKeySecp256k1 } = require('@keplr-wallet/crypto');

const messages = ['SafroQuest sign-in\nDomain: localhost:5173\nNonce: ab12', 'héllo wörld ✓ 日本語', 'a<b>&c "quoted" \\ back', 'x'.repeat(500)];
const w = walletFromPhrase(generatePhrase(24));
let same = 0, a = 0, b = 0;
for (const m of messages) {
  const kDoc = serializeSignDoc(makeADR36AminoSignDoc(w.address, m));
  if (Buffer.from(kDoc).equals(Buffer.from(ours(makeAdr36SignDoc(w.address, m))))) same++;
  const s = signArbitrary(w.privateKey, w.address, m);
  const pub = new PubKeySecp256k1(Buffer.from(s.pub_key.value, 'base64'));
  if (verifyADR36Amino('addr_safro', w.address, m, pub.toBytes(), Buffer.from(s.signature, 'base64'))) a++;
  const priv = new PrivKeySecp256k1(w.privateKey);
  const sig = priv.signDigest32(sha256(kDoc));
  const pad = (x: Uint8Array) => Buffer.concat([Buffer.alloc(32 - x.length), Buffer.from(x)]);
  const sigBytes = Buffer.concat([pad(sig.r), pad(sig.s)]);
  if (verifyArbitrary({ signer: w.address, message: m, pubKey: Buffer.from(priv.getPubKey().toBytes()).toString('base64'), signature: sigBytes.toString('base64') })) b++;
}
const hash160 = Buffer.from(bech32.fromWords(bech32.decode(w.address as `${string}1${string}`).words));
console.log({ messages: messages.length, identicalSignDocs: same, oursAcceptedByKeplr: a, keplrAcceptedByOurs: b, addressMatchesKeplr: Buffer.from(new PubKeySecp256k1(w.publicKey).getCosmosAddress()).equals(hash160) });
