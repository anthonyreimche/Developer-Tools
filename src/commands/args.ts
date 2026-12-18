// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// The words after `dev <subcommand>`: plain words, `--flag`s and
// `--option value` pairs. Core hands the words over as typed, so the options
// are read here.

const VALUED = new Set(["level", "grep", "limit", "timeout", "quiet", "point", "edge", "times"]);

export interface Args {
  words: string[];
  flags: Set<string>;
  options: Map<string, string>;
}

export function parseArgs(words: readonly string[]): Args {
  const args: Args = { words: [], flags: new Set(), options: new Map() };
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (!word.startsWith("--") || word.length === 2) {
      args.words.push(word);
      continue;
    }
    const name = word.slice(2);
    if (!VALUED.has(name)) {
      args.flags.add(name);
      continue;
    }
    const value = words[i + 1];
    if (value === undefined) throw new Error(`Give a value after ${word}.`);
    args.options.set(name, value);
    i++;
  }
  return args;
}

/** A whole number option at least `min`, or `fallback` when it isn't given. */
export function intOption(args: Args, name: string, fallback: number, min = 1): number {
  const text = args.options.get(name);
  if (text === undefined) return fallback;
  const n = Number(text);
  if (!Number.isInteger(n) || n < min) throw new Error(`--${name} takes a whole number from ${min}, not "${text}".`);
  return n;
}
