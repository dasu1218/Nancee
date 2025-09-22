const express = require("express");
const router = express.Router();
const returnController = require("../Controller/ReturnController");
const { parser: upload } = require("../upload"); // Multer parser

// CRUD routes
router.get("/", returnController.getAllReturns);
router.get("/:id", returnController.getReturnById);
router.post("/", upload.array("images", 5), returnController.addReturn); // Multer for images
router.put("/:id", upload.array("images", 5), returnController.updateReturn);
router.delete("/:id", returnController.deleteReturn);

module.exports = router;
