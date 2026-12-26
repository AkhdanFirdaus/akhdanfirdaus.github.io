---
slug: detecting-collusion-patterns-in-dpos-consensus
publishedAt: '2026-12-10'
readingTimeMinutes: 5
topic: Cybersecurity Research
title: Detecting Collusion Patterns in DPoS Consensus
excerpt: A public summary of my graduate cybersecurity research at ITB on voter coordination, cartel formation, and resilient validator committee selection.
tags:
  - DPoS
  - Consensus Security
  - Governance
relatedCaseSlug: real-time-iot-monitoring
---

## The core problem in delegated governance

Delegated Proof of Stake (DPoS) trades massive validator sets for higher throughput by letting token holders elect a smaller committee of block producers.

That efficiency introduces a familiar governance tension: when voting power concentrates or participants coordinate off-protocol, a coalition can dominate committee seats and weaken the decentralization guarantees the network promises.

## Research focus at ITB (2024–2026)

I did this research as part of my Master of Informatics — Cybersecurity program at Institut Teknologi Bandung (completed September 2026, graduated October 2026). In it, I examine how collusion patterns emerge and how selection mechanisms can push back.

- Collusion and cartel formation modeling: understanding how coordinated voting clusters behave across governance rounds.
- Validator committee selection optimization: evaluating committee selection rules that reduce single-coalition dominance.
- Governance security evaluation: balancing decentralization resilience with practical protocol assumptions.

> This post is a high-level public summary of my thesis. I plan to pursue formal publication steps as follow-up research work.
