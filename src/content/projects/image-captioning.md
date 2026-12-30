---
title: Image Captioning
description: A Transformer that generates captions from image features, one word at a time.
contribution: Implemented multi-head attention, positional encoding, and causal masking in a PyTorch decoder that generates captions from image features.
order: 1
selected: true
course: CS231n
source: https://github.com/S1mon-Chen/CS231n-sp25/blob/main/assignments/assignment3/Transformer_Captioning.ipynb
tools: [Python, PyTorch]
cover: ../../assets/vision.png
tint: blue
---

A classifier can tell you that a photograph contains a dog and a ball. A caption has to describe how they relate. Is the dog chasing the ball, or lying next to it?

For this CS231n exercise, I worked on a Transformer decoder that turns visual features into a sequence of words. The model receives a vector extracted from an image and the beginning of a caption. It predicts a distribution over the next word in the vocabulary.

## Keeping future words hidden

During training, the model sees a whole sentence at once. A triangular mask prevents each position from attending to later words. Without that mask, the decoder could read the word it was supposed to predict.

I implemented [multi-head attention and positional encoding](https://github.com/S1mon-Chen/CS231n-sp25/blob/main/assignments/assignment3/cs231n/transformer_layers.py) in PyTorch. Each decoder layer combines the visible words with the projected image features through cross-attention.

## Generating a caption

At inference time, the [captioning model](https://github.com/S1mon-Chen/CS231n-sp25/blob/main/assignments/assignment3/cs231n/classifiers/transformer.py) starts with a special start token. It takes the highest-scoring next token, appends it to the prefix, and feeds the longer sequence back into the decoder.
