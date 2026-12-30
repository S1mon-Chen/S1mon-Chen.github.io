---
title: Hog Strategy Simulator
description: A dice game simulator for comparing strategies over repeated trials.
order: 5
course: CS61A
source: https://github.com/S1mon-Chen/CS61A-fa20/blob/main/projects/hog/hog.py
tools: [Python, Simulation]
cover: ../../assets/hog.png
tint: rose
---

Rolling more dice can increase a player’s score, but it also increases the chance of rolling a one. In Hog, a single one reduces the whole roll to one point. I used this CS61A exercise to compare the trade-off at different scores.

## A strategy as a function

A strategy takes the two players’ scores and returns the number of dice to roll. Passing that function into the simulator lets the same game logic run two different strategies against each other.

## Comparing outcomes

A single game says little about a strategy. The simulator averages results over repeated games and swaps which player goes first. This separates the effect of playing first from the decisions the strategy makes.
