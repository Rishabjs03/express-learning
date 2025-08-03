const express = require("express");
const router = express.Router();
router.get("/", (req, res) => {
  res.send("user list");
});
router.get("/new", (req, res) => {
  res.send("user new form");
});
router.post("/", (req, res) => {
  res.send("Create User");
});
router
  .route("/:id")
  .get("/:id", (req, res) => {
    req.params.id;
    res.send(`get user id ${req.params.id}`);
  })
  .put("/:id", (req, res) => {
    req.params.id;
    res.send(`get user id ${req.params.id}`);
  })
  .delete("/:id", (req, res) => {
    req.params.id;
    res.send(`get user id ${req.params.id}`);
  });
module.exports = router;
