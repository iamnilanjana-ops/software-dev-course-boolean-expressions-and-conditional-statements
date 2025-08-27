// game.js
// Text Adventure with boolean logic + nested conditionals
// Run: node game.js

"use strict";

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// small helper to ask questions nicely
const ask = (q) =>
  new Promise((resolve) =>
    rl.question(q, (ans) => resolve(ans.trim().toLowerCase()))
  );

// --- Game State ---
let hasSword = false;
let hasCompass = false;
let visitedVillage = false;

// --- Scenes ---
async function intro() {
  console.log(`
You wake up in a dark forest. There are two paths: one to the mountains and one to a village.
Your choice will determine your fate!
`);
}

async function start() {
  await intro();
  const first = await ask('Where do you go? Type "mountains" or "village": ');
  if (first.startsWith("m")) {
    await mountainsScene();
  } else if (first.startsWith("v")) {
    await villageScene();
  } else {
    console.log("I didn't catch that. Let's try again.\n");
    return start(); // simple loop on invalid input
  }
}

async function mountainsScene() {
  console.log(`
You reach the foothills. Wind howls through the pass.
A gleam catches your eye: a sword is wedged in a stone.
`);
  const take = await ask('Do you take the sword? (yes/no): ');
  if (take.startsWith("y")) {
    hasSword = true;
    console.log("You take the sword. It feels well-balanced.\n");
  } else {
    console.log("You leave the sword where it rests.\n");
  }

  const next = await ask('Press on to the "cave" or detour to the "village"? ');
  if (next.startsWith("v")) {
    return villageScene();
  } else {
    return caveScene();
  }
}

async function villageScene() {
  visitedVillage = true;
  console.log(`
You arrive at a small village. An elder greets you and offers a compass.
You can "help" repair a fence, "pay" three coins, or "decline".
`);
  const choice = await ask('What do you do? ("help" / "pay" / "decline"): ');
  if (choice.startsWith("h") || choice.startsWith("p")) {
    hasCompass = true;
    console.log("You receive the compass. It hums faintly when you face north.\n");
  } else {
    console.log("You decline the offer and keep your hands free.\n");
  }

  const next = await ask('Head for the "mountains" or the "cave"? ');
  if (next.startsWith("m")) {
    return mountainsScene();
  } else {
    return caveScene();
  }
}

async function caveScene() {
  console.log(`
A shadowy guardian blocks a stone door etched with a star map.
You may try to "fight" the guardian or "puzzle" out the mechanism.
`);

  const action = await ask('Choose your approach ("fight" / "puzzle"): ');

  if (action.startsWith("f")) {
    // Using && and || together, and a nested structure
    if (hasSword && (hasCompass || visitedVillage)) {
      console.log(`
With your sword — and clues gleaned from either the compass or village lore —
you defeat the guardian and slide the door open. Ending: VICTORY!`);
    } else if (!hasSword) { // using !
      console.log(`
You charge in bare-handed. The guardian easily overpowers you.
Ending: Defeat.`);
    } else {
      console.log(`
You fight bravely, but without guidance you get lost in the tunnels.
Ending: Lost in the dark.`);
    }
  } else {
    // "puzzle" route with nested conditionals and !
    if (hasCompass && (!visitedVillage || hasSword)) {
      console.log(`
You align the star map with the compass${hasSword ? " while steadying your nerves with the sword" : ""}.
The door rumbles open. Ending: CLEVER WIN!`);
    } else if (!hasCompass && hasSword) {
      console.log(`
You try to pry the mechanism with the sword. A trap springs.
Ending: Ouch.`);
    } else {
      console.log(`
The symbols make no sense without tools or hints.
Ending: Stuck.`);
    }
  }

  const again = await ask("\nPlay again? (yes/no): ");
  if (again.startsWith("y")) {
    // reset state for a clean replay
    hasSword = false;
    hasCompass = false;
    visitedVillage = false;
    console.clear?.();
    return start();
  } else {
    console.log("\nThanks for playing!");
    rl.close();
  }
}

// kick it off
start();
