---
title: Image Classification with a CNN
description: A three-layer convolutional network with forward and backward passes in NumPy.
order: 4
course: CS231n
source: https://github.com/S1mon-Chen/CS231n-sp25/blob/main/assignments/assignment2/cs231n/classifiers/cnn.py
tools: [Python, NumPy]
cover: ../../assets/cnn.png
tint: violet
---

For this CS231n exercise I implemented a three-layer image classifier. A convolution extracts local features from an image. A rectified linear unit and a pooling operation reduce those features to a smaller array before two fully connected layers produce class scores.

## Checking the dimensions

A padded convolution preserves the image height and width. Pooling over non-overlapping two-by-two windows halves both dimensions for an even-sized input. The first fully connected layer therefore takes one quarter as many values per channel as the convolution produced.

## Training the network

The training pass combines softmax loss with an L2 penalty on the weights. I passed the gradients back through each layer in reverse order, reusing the intermediate values saved during the forward pass.
