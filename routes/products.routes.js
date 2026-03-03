const router = require("express").Router();
const { readDB, writeDB } = require("../data/db");

router.get("/", async (req, res, next) => {
  try {
    const db = await readDB();
    res.json(db.products);
  } catch (e) {
    next(e);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const db = await readDB();

    const product = db.products.find((p) => Number(p.id) === id);
    if (!product) return res.status(404).json({ message: "product not found" });

    res.json(product);
  } catch (e) {
    next(e);
  }
});

// router.put("/:id", async (req, res, next) => {
//   try {
//     const id = Number(req.params.id);
//     const db = await readDB();

//     const index = db.products.findIndex((p) => Number(p.id) === id);
//     if (index === -1)
//       return res.status(404).json({ message: "product not found" });

//     const newProduct = { ...req.body, id: db.products[index].id };
//     db.products[index] = newProduct;

//     await writeDB(db);

//     res.json({ message: "product replaced", product: newProduct });
//   } catch (e) {
//     next(e);
//   }
// });

router.patch("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const db = await readDB();

    console.log(id);

    const product = db.products.find((p) => Number(p.id) === id);
    if (!product) return res.status(404).json({ message: "product not found" });

    Object.assign(product, req.body);
    await writeDB(db);

    res.json({ message: "product updated", product });
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const db = await readDB();

    const index = db.products.findIndex((p) => Number(p.id) === id);
    if (index === -1)
      return res.status(404).json({ message: "product not found" });

    const [deleted] = db.products.splice(index, 1);
    await writeDB(db);

    res.json({ message: "product deleted", product: deleted });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
