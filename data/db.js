const fs = require("fs/promises"); // use async await version instead of callbacks
const path = require("path"); //helper module to deal with os paths

// __dirname => built in variable to retrieve current project folder
// .. folder up
const DB_PATH = path.join(__dirname, "..", "db.json");

// function to read from file , it works with async await and return promise
async function readDB() {
  // reading file
  // utf - 8 to return the file as string
  const raw = await fs.readFile(DB_PATH, "utf-8");
  // convert string to js object
  return JSON.parse(raw);
}

//method to write on file
// null => we are not using replacer
// 2 => 2 spaces
async function writeDB(db) {
  // write on the file
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

// generate id more than current by 1
function nextId(items) {
  // loop on all items and return only one value
  const max = items.reduce((m, it) => Math.max(m, Number(it.id) || 0), 0);
  return max + 1;
}

// named exports
module.exports = { readDB, writeDB, nextId };
