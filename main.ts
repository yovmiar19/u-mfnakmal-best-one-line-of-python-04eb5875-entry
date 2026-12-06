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
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "import re;print([n for n in range(2,40) if not re.match(r'^(11+?)\\1+$','1'*n)])";

// Gate: the entry must be 1-500 UTF-8 characters (RULES.txt).
if (LINE.length < 1 || LINE.length > 500) {
  throw new Error(`Entry is ${LINE.length} characters, outside 1-500`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and confirm the file holds exactly the line — no
// trailing newline, no escaping drift on the \1 backreference.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
