---
title: Comment une question ne revient jamais avant 10 tentatives, et le bogue trouvé par nos tests
date: 2026-11-23
tags: ingénierie, tests
excerpt: La règle est simple. La respecter avec de petites banques a demandé un test, et ce test a trouvé un piège classique de JavaScript.
---
Les joueurs remarquent vite quand un jeu se répète. SafroQuest promet qu'une question ne reviendra pas dans vos 10 dernières tentatives.

## La règle

À chaque tirage, on prend les questions que vous avez vues le plus récemment, on les retire de la banque, et on choisit au hasard parmi le reste. La position des réponses est aussi mélangée côté serveur à chaque fois : mémoriser « la deuxième option » ne sert à rien.

## Une banque trop petite

Avec quelques questions seulement, en exclure dix ne laisse rien à tirer. La fenêtre se réduit donc : avec 3 questions, on exclut les 2 dernières ; avec 1 question, aucune.

## Le bogue

Notre première version faisait ceci :

```ts
const recent = new Set(history.slice(-window));
```

Quand la banque n'avait qu'une question, la fenêtre valait 0. En JavaScript, `slice(-0)` équivaut à `slice(0)`, qui renvoie **tout** le tableau. Toutes les questions semblaient « récentes », la liste éligible était vide, et le tirage échouait.

Un test sur la banque à une question l'a attrapé. La correction tient en une ligne :

```ts
const recent = new Set(window === 0 ? [] : history.slice(-window));
```

## La preuve

Un deuxième test tire 2 000 questions de suite dans une banque de 17 et échoue si une question réapparaît dans les 10 tirages. Vous pouvez lire les deux dans `apps/api/src/api.test.ts`.
