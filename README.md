# Best One Line of Python

[![make.fun](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/yovmiar19/u-mfnakmal-best-one-line-of-python-04eb5875-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/yovmiar19/u-mfnakmal-best-one-line-of-python-04eb5875-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

Entry for the [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875) bounty on make.fun.

## The line

```python
import re;print([n for n in range(2,40) if not re.match(r'^(11+?)\1+$','1'*n)])
```

79 characters. A regex prime finder: each number `n` is written in unary
(`'1' * n`) and tested against `^(11+?)\1+$` — a number is composite
exactly when its run of `1`s splits into equal repeating groups, so the
numbers that *don't* match are the primes. It prints:

```
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]
```

## How it works

`main.ts` (Node 22) writes the line, exactly as-is, to `/output/entry.txt`.
Run it with:

```sh
node main.ts
```
