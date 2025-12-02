const fs = require("fs");

function safeCracker(safeData) {
  let position = 50;
  let password = 0;
  for (let [direction, clicks] of safeData) {
    for (let i = 0; i < clicks; i++) {
      if (direction === "L") {
        position -= 1;
        if (position === -1) {
          position = 99;
        }
      } else if (direction === "R") {
        position += 1;
        if (position === 100) {
          position = 0;
        }
      }
      if (position === 0) {
        password += 1;
      }
    }
  }

  return password;
}

function formatData(data) {
  const lines = data.split("\n");
  const safeData = [];
  for (const line of lines) {
    const splitLine = line.match(/^([LR])(\d+)$/);
    safeData.push([splitLine[1], parseInt(splitLine[2], 10)]);
  }
  return safeData;
}

function main() {
  const filePath = process.argv[2];
  const data = fs.readFileSync(filePath, "utf8");

  const safeData = formatData(data);

  const password = safeCracker(safeData);
  console.log(password);
}

main();
