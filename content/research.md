---
# ── Research page: content/research.md → /research/ ─────────────────────────
# Header details. The page body is the Markdown below the closing "---".
# Paragraphs that start with "TODO" are notes: they show in `npm run dev`
# and are removed by `npm run build`. Use $...$ / $$...$$ for maths (KaTeX).
title: "Machine Learning for Binary Neutron Star Gravitational Waveforms"
description: >-
  Overview of my bachelor's thesis project at IIT Bombay: deep learning
  surrogates, including neural operators, for binary neutron star gravitational
  waveforms. Manuscript in preparation.
context: "Bachelor's thesis project · Dept. of Physics, IIT Bombay"
period: "Jan 2026 – present"
status: "Manuscript in preparation"
supervisor: "Prof. Rahul Kashyap, Dept. of Physics, IIT Bombay"
coauthor: "" # T7: add the name here only if the co-author can be named.
tags: ["FNO", "DeepONet", "Optuna"]
preprint: "" # Add the arXiv link here once the preprint is posted. Leave "" until then.
code: "" # T12: public repo link, only if the code can be public.

# T1: keep false until Prof. Kashyap confirms figures can go on a public site.
# Then put image files in public/figures/ and list them like the example.
showFigures: false
figures: []
#  - src: "figures/waveform-predicted-vs-true.webp"
#    alt: "Describe what the figure shows, for screen readers."
#    caption: "One-line caption."
#    width: 1200
#    height: 600
---

## Problem

This project builds fast deep learning surrogates for the gravitational waveforms of binary neutron star mergers.

TODO(T3): 2–3 sentences of motivation in your own words: where the training waveforms come from (e.g. numerical-relativity simulations, if that is right), why a fast, accurate surrogate matters and who would use it. Must be physics-correct, and add it to the CV too.

## Data and pipeline

I built an end-to-end data pipeline: extracting the waveforms from raw HDF5 files and decomposing them mathematically before training.

TODO(T4): name the decomposition you used (for example amplitude and phase), and decide whether the move to predicting h₊ and h× directly (from the earlier brief) belongs in this story.

## Models

I designed and compared several deep learning surrogates, including neural operators: the Fourier Neural Operator (FNO) and DeepONet.

## What went wrong

I identified phase dephasing as the main bottleneck. Dephasing means the predicted waveform's phase drifts away from the true phase over time. Overlap is a normalised inner product of the two waveforms, so cycles that are out of phase cancel instead of adding up: an accumulated drift lowers the overlap even when the amplitude is right.

TODO: describe in your own words what the failure looked like in your runs (directives §5 has an example, but it must match what you actually saw).

## What fixed it

I adapted dual time grids and Fourier positional encodings from the literature, and tuned the models with Optuna hyperparameter search.

TODO: one line on what each of the two changes does in your setup, in terms you are happy to be asked about in an interview.

## Result

Waveform overlap went from 0.05 to over 0.70. Overlap measures how closely a predicted waveform matches the true waveform, on a scale where 1 is a perfect match.

TODO(T13): confirm the exact overlap definition you used (noise-weighted inner product? maximised over time and phase shifts?) before adding more detail or the formula.

## Status

Manuscript in preparation. The project is ongoing. In February 2026 I gave a talk on RNN, CNN and PINN methods for gravitational-wave signals at the [AI/ML for Gravitational Wave Astronomy workshop](https://sites.google.com/physics.iitm.ac.in/ai-ml-gwa), IIT Madras.

TODO(T5): current status of the ongoing experiments and what comes next. If you add next steps, rename this heading to "Status and next steps".
