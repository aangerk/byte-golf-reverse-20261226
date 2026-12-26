const fs = require("node:fs");

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const lines = text.split("\n");
if (!lines.at(-1)) lines.pop();
const answer = lines.map(line => [...line].reverse().join("") + "\n").join("");
fs.writeFileSync("/output/" + file.slice(0, -2) + "out", answer);
