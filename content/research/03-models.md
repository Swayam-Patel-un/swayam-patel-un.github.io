---
title: "Models"
figure: "operators"
figureKind: "Schematic"
caption: >-
  DeepONet splits the job in two: a branch net encodes the binary's parameters,
  a trunk net encodes time (as Fourier features), and the waveform at each
  time is their dot product. An FNO layer works in the frequency domain: it
  keeps only the lowest Fourier modes, multiplies them by learned weights and
  transforms back, so every layer sees the whole time window at once.
---

I benchmarked 14 surrogate architectures, from MLPs, LSTMs, TCNs and CNNs to transformers, an SVD-based reduced-order model and two neural operators, DeepONet and the Fourier Neural Operator (FNO). Each was tuned with Optuna hyperparameter search.
