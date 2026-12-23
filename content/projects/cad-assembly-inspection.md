---
title: CAD Assembly Inspection
tagline: Compares a photo of a real assembly with its CAD model and says which parts are missing or look wrong.
year: 2026
featured: true
order: 4
status: Prototype
stack: [Python, PyTorch, DINOv2, OpenCV, Hugging Face Transformers, NumPy]
tags: [Python, AI/ML, Computer Vision]
github: https://github.com/SakthiQ/cad-assembly-inspection
highlights:
  - Caught all 7 defects across 5 test photos, with no training
  - One false alarm in 53 checks on unchanged parts
  - Parts the camera can't see are reported as not visible, never as missing
---

I built this as a take-home assignment.

## The problem
Given a CAD model and one phone photo of the finished assembly, decide for every part whether it is present, missing, or present but wrong. There were only five photos, so training a model wasn't an option.

## How it works
1. **Decide what can be checked.** The camera sees one side of the box. Hidden parts are reported as *not visible*, never as missing.
2. **Line up the CAD with the photo.** SIFT feature matching failed, because a clean render and a phone photo share almost no key points. Aligning edge images with OpenCV's ECC optimiser worked.
3. **Ask a two-sided question.** For each part: does this spot look more like the part, or more like the surface behind it? **DINOv2** features make a render and a photo comparable without training.
4. **Compare siblings.** Five identical bolts should look alike. One that doesn't is marked suspect, which catches tampering the presence check misses.

## Results
- **7 of 7 defects caught**, and all 4 missing parts were labelled "missing".
- **1 false alarm in 53 checks** on unchanged parts.
- Present parts scored 0.107 or higher and missing parts 0.027 or lower, so the 0.06 cut-off sits in a clear gap.

## Limits
Five photos and seven defects show that the approach works on this data. They don't show how accurate it would be on a factory floor. That needs a much larger labelled set.
