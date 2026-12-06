// Best One Line of Python
// (make.fun bounty u-mfnakmal-best-one-line-of-python-04eb5875)
//
// One line of Python: a regex prime finder. It prints every prime from
// 2 to 37 by testing each number's unary form against the regex
// ^(11+?)\1+$ — a number is composite exactly when its run of 1s splits
// into equal repeating groups, so the numbers that DON'T match are the
// primes. A real job (prime sieve) done by a pattern most readers would
// never think to use for arithmetic.
//
// The program writes that line, exactly as-is, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "import re;print([n for n in range(2,40) if not re.match(r'^(11+?)\\1+$','1'*n)])";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
