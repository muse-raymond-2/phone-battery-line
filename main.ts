const fs = require("node:fs");

const line = "I'm at 3% because you used my flashlight to find the charger that was already plugged in by your bed.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
