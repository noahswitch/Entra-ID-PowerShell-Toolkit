import type { Command } from "./types";

/**
 * Lightweight client-side fuzzy-ish search across the command catalog.
 * Ranks by weighted field matches so the most relevant commands surface first.
 */
export function searchCommands(commands: Command[], query: string): Command[] {
  const q = query.trim().toLowerCase();
  if (!q) return commands;

  const terms = q.split(/\s+/).filter(Boolean);

  const scored = commands
    .map((cmd) => {
      const haystacks: Array<[string, number]> = [
        [cmd.title.toLowerCase(), 6],
        [cmd.template.toLowerCase(), 5],
        [cmd.category.toLowerCase(), 4],
        [cmd.description.toLowerCase(), 3],
        [cmd.tags.join(" ").toLowerCase(), 3],
        [cmd.module.toLowerCase(), 2],
        [(cmd.scopes ?? []).join(" ").toLowerCase(), 2],
        [cmd.details.toLowerCase(), 1],
        [cmd.parameters.map((p) => `${p.name} ${p.label} ${p.description}`).join(" ").toLowerCase(), 1],
      ];

      let score = 0;
      for (const term of terms) {
        let termScore = 0;
        for (const [text, weight] of haystacks) {
          if (text.includes(term)) termScore += weight;
        }
        // Every term must match somewhere for the command to qualify.
        if (termScore === 0) return { cmd, score: -1 };
        score += termScore;
      }
      return { cmd, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((s) => s.cmd);
}
