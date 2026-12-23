---
title: Pyramid DCT Forgery Detection
tagline: Finds tampered regions in images using multi-scale frequency analysis.
year: 2025
featured: false
order: 9
github: https://github.com/SakthiQ/pyramid-dct-forgery-detection
status: Complete
stack: [Python, FastAPI, NumPy, React, Vite, Docker]
tags: [Python, AI/ML, React]
highlights:
  - Multi-scale DCT features with chi-square testing
  - Outputs heatmaps and masks of suspected tampering
---

An edited region of a photo often carries different compression traces from the rest of the image, even when it looks seamless. This system looks for those differences.

- Splits images into a pyramid of scales and runs **DCT (discrete cosine transform)** frequency analysis on each.
- Extracts kurtosis, entropy and variance features and applies **chi-square tests** to flag regions that don't match the rest of the image.
- Produces heatmaps and masks of tampered regions, served through a FastAPI backend and a React web interface for real-time analysis.
