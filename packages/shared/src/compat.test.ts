import { base64 } from '@scure/base';
import { adr36SignDoc, serializeAminoSignDoc, verifyAdr36Signature } from '@zunialab/sdk-core';
import { describe, expect, it } from 'vitest';
import { generatePhrase, makeAdr36SignDoc, serializeSignDoc, signArbitrary, verifyArbitrary, walletFromPhrase } from './index.ts';

// Independent cross-check: Zunia's own ADR-036 implementation must agree with ours.
// (A second cross-check against Keplr's reference library: packages/shared/scripts/crosscheck-keplr.mts)
const enc = new TextEncoder();
const messages = ['SafroQuest sign-in\nDomain: localhost:5173\nNonce: ab12', 'héllo wörld ✓ 日本語', 'a<b>&c "quoted"', 'x'.repeat(500)];

describe('ADR-036 compatibility with Zunia', () => {
  it('builds byte-identical sign docs and signs what Zunia verifies', () => {
    for (let i = 0; i < 6; i++) {
      const w = walletFromPhrase(generatePhrase(i % 2 ? 12 : 24));
      for (const m of messages) {
        const ours = serializeSignDoc(makeAdr36SignDoc(w.address, m));
        const theirs = serializeAminoSignDoc(adr36SignDoc(w.address, enc.encode(m)) as never);
        expect(Buffer.from(ours).equals(Buffer.from(theirs))).toBe(true);
        const s = signArbitrary(w.privateKey, w.address, m);
        expect(verifyAdr36Signature({ signer: w.address, data: m, pubKey: base64.decode(s.pub_key.value), signature: base64.decode(s.signature) })).toBe(true);
        expect(verifyArbitrary({ signer: w.address, message: m, pubKey: s.pub_key.value, signature: s.signature })).toBe(true);
      }
    }
  });
});
