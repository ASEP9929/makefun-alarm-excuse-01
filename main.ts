import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — my alarm rang in my dream, so dream-me hit snooze, thanked it politely, and rolled over.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
