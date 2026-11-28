---
title: How a question never comes back within 10 attempts, and the bug our tests caught
date: 2026-11-23
tags: engineering, testing
excerpt: The rule is simple. Getting it right for small pools took a test, and the test found a classic JavaScript trap.
---
Players quickly notice when a game repeats itself. SafroQuest promises that a question will not come back within your last 10 attempts.

## The rule

For each draw we take the questions you saw most recently, remove them from the pool, and pick at random among the rest. The answer positions are also shuffled on the server every time, so memorising "the second option" does not work.

## A pool that is too small

With only a handful of questions, excluding ten of them leaves nothing to draw. So the window shrinks to fit: with a pool of 3, the last 2 are excluded; with a pool of 1, nothing is.

## The bug

Our first version did this:

```ts
const recent = new Set(history.slice(-window));
```

When the pool had a single question, the window became 0. In JavaScript, `slice(-0)` is `slice(0)`, which returns the **whole** array. Every question looked "recent", the eligible list was empty, and the draw failed.

A test for the one-question pool caught it. The fix is one line:

```ts
const recent = new Set(window === 0 ? [] : history.slice(-window));
```

## The proof

A second test draws 2,000 questions in a row from a pool of 17 and fails if any question appears twice within 10 draws. You can read both in `apps/api/src/api.test.ts`.
