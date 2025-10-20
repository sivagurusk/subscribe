// backend/routes/subscriptionRoutes.js
const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { addSubscription, getSubscriptions, deleteSubscription } = require("../controllers/subscriptionController");

router.post("/", auth, addSubscription);
router.get("/", auth, getSubscriptions);
router.delete("/:id", auth, deleteSubscription);

module.exports = router;
