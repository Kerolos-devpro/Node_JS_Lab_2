const router = require("express").Router();

router.get("/", (req, res) => {
  res.json({ message: "welcome" });
});

module.exports = router;
