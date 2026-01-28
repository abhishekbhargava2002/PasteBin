const express = require("express");
const router = express.Router();
const { createPaste, getPaste, paste, UIcreatePage, UIpaste  } = require("../controller/init");

router.post("/pastes", createPaste);
router.get("/pastes/:id", getPaste);
router.get("/p/:id", paste);

// UI
router.get("/", UIcreatePage);
router.get("/p/:id", UIpaste);

module.exports = router;
