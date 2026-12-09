---
title: "Data and pipeline"
figure: "flow"
figureKind: "Schematic"
figureLabel: "Thesis pipeline, from simulation data to overlap"
steps:
  - title: "NR simulations"
    detail: "224 CoRe numerical-relativity simulations, read from HDF5 files."
  - title: "Decompose and align"
    detail: "Strain split into h₊ and h×; merger set to t = 0 and the phase fixed to zero there; post-merger part kept."
  - title: "Surrogate model"
    detail: "Maps the binary's parameters (mass ratio, tidal deformability, masses) to the waveform."
    key: true
  - title: "Predicted waveform"
    detail: "h₊(t) and h×(t) over the post-merger window."
  - title: "Overlap"
    detail: "Normalised inner product with the true waveform; 1 is a perfect match."
caption: >-
  Every simulation goes through the same steps, so all 14 surrogates are
  trained and scored on identical data. Aligning the waveforms at merger means
  a model only has to learn how the signal's shape depends on the binary, not
  arbitrary offsets in time and phase.
---

The data are the post-merger signals of 224 numerical-relativity simulations from the CoRe database. I built the pipeline from the raw HDF5 files to training-ready waveforms.
