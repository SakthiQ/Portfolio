---
title: ChainJudge
tagline: Tamper-proof, anti-collusion hackathon judging on EVM smart contracts.
year: 2025
featured: false
order: 7
status: Complete
stack: [Solidity, Hardhat, React 18, ethers.js, IPFS, ERC-721]
tags: [Blockchain, Security, React]
github: https://github.com/SakthiQ/blockchain-project
highlights:
  - Commit-reveal blind scoring and conflict-of-interest recusal
  - Soulbound ERC-721 winner certificates with on-chain SVG
  - 38 contract tests, all passing
---

Hackathon judging runs on trust: judges can copy or coordinate scores, and results can be changed after the fact. ChainJudge, an undergraduate capstone, moves scoring onto EVM smart contracts so every score and result is on the record. It grows a 4-module design from a research paper into a 4-tier architecture with 17 features.

- **Commit-reveal blind scoring** so judges can't copy each other's scores.
- **Trimmed-mean, quorum-gated leaderboard** with deterministic 5-tier tie-breaking.
- **Dispute and appeal window** with a finalization guard.
- **Soulbound ERC-721 winner NFTs** with on-chain SVG, and IPFS media storage.
- Gas optimizations (storage caching, `viaIR`), and a React + ethers.js frontend with MetaMask.
