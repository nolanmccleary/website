---
title: Reading an Eye Diagram
date: 2026-11-05
description: A quick tour of the single most useful plot in high-speed serial links.
---

The **eye diagram** is what you get when you overlay every unit interval (UI) of a serial
bitstream on top of itself, triggered on the recovered clock. Thousands of bits land on the
same little window, and the superposition of all those transitions leaves an opening in the
middle — the *eye*. The bigger and cleaner the opening, the more margin you have.

## Why the opening matters

A receiver samples near the center of the eye and decides *one* or *zero* by comparing against a
threshold. Two things eat your margin: horizontal closure (jitter) steals timing room, and
vertical closure (noise, ISI) steals voltage room. The quality of the decision is captured by the
$Q$-factor, $Q = \frac{\mu_1 - \mu_0}{\sigma_1 + \sigma_0}$, and the bit error rate falls out of it:

$$
\mathrm{BER} = \frac{1}{2}\,\operatorname{erfc}\!\left(\frac{Q}{\sqrt{2}}\right)
$$

So every extra unit of $Q$ buys you orders of magnitude in BER — which is why so much firmware
effort goes into equalization that pries the eye back open.

![A stylized eye diagram: two transition edges crossing into a central opening.](./figures/eye.svg)

## Measuring it in software

Given arrays of sampled levels for the bits you believe are ones and zeros, the $Q$-factor is a
two-line function:

```python
import numpy as np

def q_factor(ones: np.ndarray, zeros: np.ndarray) -> float:
    """Separation of the two level distributions, in units of total noise."""
    mu1, mu0 = ones.mean(), zeros.mean()
    s1, s0 = ones.std(), zeros.std()
    return (mu1 - mu0) / (s1 + s0)
```

That's the whole trick: the eye is a histogram you can see, and $Q$ is the number that tells you
whether the link will hold.

> This post is a demo proving the Markdown + KaTeX + figures + syntax-highlighting pipeline. Delete
> `src/content/posts/reading-an-eye-diagram/` when you want an empty posts section.
