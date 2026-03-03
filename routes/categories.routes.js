const router = require("express").Router();
const { readDB, writeDB, nextId } = require("../data/db");

router.get("/", async (req, res, next) => {
  try {
    const db = await readDB();
    res.json(db.categories);
  } catch (e) {
    next(e);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const db = await readDB();

    const category = {
      id: req.body.id ?? nextId(db.categories),
      name: req.body.name,
    };

    db.categories.push(category);
    await writeDB(db);

    res.status(201).json({ message: "category created", category });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
