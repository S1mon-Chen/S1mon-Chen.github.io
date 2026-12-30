---
title: Cats Typing Test
description: A multiplayer typing test with autocorrect and word-by-word timing.
contribution: Implemented autocorrect using bounded edit distance and compared players’ typing speeds from per-word timestamps.
order: 3
selected: true
course: CS61A
source: https://github.com/S1mon-Chen/CS61A-fa20/tree/main/projects/cats
tools: [Python, Recursion]
cover: ../../assets/cats.png
tint: orange
---

Cats is a typing test from CS61A. I worked on picking passages by topic, scoring a typed passage, and comparing players as they type the same text.

## How close is a typo?

For a word like “kitten” typed as “kiten”, inserting one missing letter is enough. My [autocorrect implementation](https://github.com/S1mon-Chen/CS61A-fa20/blob/main/projects/cats/cats.py) recursively compares three possibilities at a mismatch. It can insert, delete, or replace a letter. Each edit spends part of a fixed budget, so the search can stop exploring an expensive branch.

## Comparing players

A player’s progress is the fraction of the passage they have typed correctly up to the first mistake. For the final comparison, the difference between consecutive timestamps gives the time spent on each word. This makes it possible to identify the fastest player for each word, even when someone else wins the race.
