const express = require("express");
const path = require("path");

const router = express.Router();

router.get("/createitem", (req, res, next) => {
  console.log("first middleware");
  res.sendFile(path.join(__dirname, "../", "views", "createitem.html"));
});
router.post("/item", (req, res, next) => {
  console.log("first middleware");
  res.send("<ul><li>User 1</li><li>User 2</li></ul>");
});

module.exports = router;
