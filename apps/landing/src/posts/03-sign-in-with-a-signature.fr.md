---
title: Se connecter avec une signature, expliqué aux débutants
date: 2026-11-22
tags: wallets, sécurité
excerpt: Pas de mot de passe, pas d'e-mail. Votre wallet signe un court texte et le serveur le vérifie. Voici ce qui se passe, et ce que nous avons vérifié ou non.
---
SafroQuest n'a pas de mot de passe. Vous prouvez qui vous êtes en signant un court texte avec votre wallet.

## Les cinq étapes

1. L'application envoie votre adresse au serveur et reçoit un texte contenant le nom du site, votre adresse, un nombre aléatoire (nonce) et une heure d'expiration, cinq minutes plus tard.
2. Votre wallet affiche le texte et vous demande de le signer. C'est une signature **hors chaîne** du type que les wallets Cosmos appellent `signArbitrary` (ADR-036). Elle ne peut pas être envoyée comme transaction et ne coûte rien.
3. L'application renvoie la signature et votre clé publique.
4. Le serveur vérifie que la clé publique correspond à votre adresse, que la signature correspond au texte, et que le nonce n'a jamais servi.
5. Si tout concorde, vous obtenez une session. Renvoyer la même signature échoue, car le nonce est consommé.

## Votre clé ne bouge pas

La clé privée reste dans votre wallet ou, pour le wallet SafroQuest, chiffrée sur votre appareil par votre PIN.

## Ce que nous avons vérifié

Nous avons comparé notre code avec du code de référence de deux équipes de wallets. Le document signé est identique octet pour octet à celui de Keplr, les signatures produites par notre code sont acceptées par les vérificateurs de Keplr et de Zunia, et l'inverse vaut pour Keplr. L'une de ces vérifications est maintenant un test automatisé.

## Ce que nous n'avons pas vérifié

Nous n'avons pas encore essayé les vraies extensions de navigateur ni le parcours sur téléphone, et les points d'accès du testnet Safrochain étaient hors de portée pendant nos contrôles. La liste complète, avec un protocole de test que chacun peut suivre, est sur [la page de vérification](https://github.com/sammywasukundi/safroquest/blob/main/docs/WALLET-VERIFICATION.md).
