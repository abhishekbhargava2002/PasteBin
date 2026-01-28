const express = require("express");
const router = express.Router();
const { createPaste, getPaste, paste } = require("../controller/init");

router.post("/pastes", createPaste);
router.get("/pastes/:id", getPaste);
router.get("/p/:id", paste);

module.exports = router;
