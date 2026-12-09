---
title: "Why alignment matters"
figure: "alignment"
figureKind: "Illustrative · synthetic signals, not research data"
caption: >-
  Overlap compares two waveforms point by point, so an offset in time or phase
  puts peaks against troughs and drags the overlap down even when the shapes
  agree. Following the waveform-modelling literature, every waveform is
  aligned at merger and its phase is fixed there, for both training and
  evaluation.
---

The overlap is a normalised inner product of the predicted and true waveforms, computed without detector-noise weighting. It is very sensitive to phase: a waveform that drifts out of phase with the truth scores badly even if its amplitude is right.
