---
title: Signing in with a signature, explained for beginners
date: 2026-11-22
tags: wallets, security
excerpt: No password, no email. Your wallet signs a short text, and the server checks it. Here is what happens, and what we have and have not verified.
---
SafroQuest has no password. You prove who you are by signing a short text with your wallet.

## The five steps

1. The app sends your address to the server and receives a text with the site name, your address, a random number (nonce) and an expiry time, five minutes later.
2. Your wallet shows the text and asks you to sign it. This is an **off-chain** signature of the kind Cosmos wallets call `signArbitrary` (ADR-036). It cannot be sent as a transaction and costs nothing.
3. The app sends back the signature and your public key.
4. The server checks that the public key matches your address, that the signature matches the text, and that the nonce was never used.
5. If everything matches, you get a session. Sending the same signature again fails, because the nonce is spent.

## Your key never moves

The private key stays in your wallet, or, for the SafroQuest wallet, encrypted on your device by your PIN.

## What we verified

We compared our code with reference code from two wallet teams. The signed document is byte-for-byte identical to Keplr's, signatures made by our code are accepted by Keplr's and Zunia's verifiers, and the reverse holds for Keplr. One of these checks is now an automated test.

## What we have not verified

We have not yet tried the real browser extensions or the phone flow, and the Safrochain testnet endpoints were out of reach during our checks. The full list, with a test protocol anyone can follow, is in [the verification page](https://github.com/sammywasukundi/safroquest/blob/main/docs/WALLET-VERIFICATION.md).
