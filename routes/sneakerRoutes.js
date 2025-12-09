const express = require("express");
const router = express.Router();
const sneakerController = require("../controllers/sneakerController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");
const { validateSneaker } = require("../middleware/validateMiddleware");

// GET /api/sneakers - Get all sneakers with filtering/search
router.get("/", verifyToken, sneakerController.getAllSneakers);

// GET /api/sneakers/:id - Get single sneaker
router.get("/:id", verifyToken, sneakerController.getSneakerById);

// POST /api/sneakers - Create new sneaker [Admin only]
router.post(
  "/",
  verifyToken,
  isAdmin,
  validateSneaker,
  sneakerController.createSneaker
);

// PUT /api/sneakers/:id - Update sneaker [Admin only]
router.put("/:id", verifyToken, isAdmin, sneakerController.updateSneaker);

// DELETE /api/sneakers/:id - Delete sneaker [Admin only]
router.delete("/:id", verifyToken, isAdmin, sneakerController.deleteSneaker);

module.exports = router;
