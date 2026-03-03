const router = require("express").Router();
const { readDB, writeDB, nextId } = require("../data/db");

router.get("/", async (req, res, next) => {
  try {
    const db = await readDB();
    res.json(db.users);
  } catch (e) {
    next(e);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const db = await readDB();

    const user = db.users.find((u) => Number(u.id) === id);
    if (!user) return res.status(404).json({ message: "user not found" });

    res.json(user);
  } catch (e) {
    next(e);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const db = await readDB();

    const user = {
      id: req.body.id ?? nextId(db.users),
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
    };

    db.users.push(user);
    await writeDB(db);

    res.status(201).json({ message: "user created", user });
  } catch (e) {
    next(e);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const db = await readDB();

    const user = db.users.find((u) => Number(u.id) === id);
    if (!user) return res.status(404).json({ message: "user not found" });

    user.password = req.body.password;
    await writeDB(db);

    res.json({ message: "password updated", user });
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const db = await readDB();

    const index = db.users.findIndex((u) => Number(u.id) === id);
    if (index === -1)
      return res.status(404).json({ message: "user not found" });

    const [deleted] = db.users.splice(index, 1);
    await writeDB(db);

    res.json({ message: "user deleted", user: deleted });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
