// import express from "express";
// import { chat } from "../controllers/chatController.js";

// const router = express.Router();

// router.post("/", chat);

// export default router;

import express from "express";
import { chat } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, chat);

export default router;