import { mkdirSync, writeFileSync } from "node:fs";

// One-line Yelp review by a Sims Sim, rating the player who controls them.
const REVIEW =
  "★☆☆☆☆ He deleted the ladder, locked the door, and watched me flail " +
  "in the pool for 'content' while my hunger bar blinked red. My moodlets " +
  "are all red. One star. Send a firefighter, not a like.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
