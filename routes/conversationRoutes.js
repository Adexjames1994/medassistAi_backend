import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {

    getConversations,

    getConversation,

    createConversation,

    renameConversation,

    deleteConversation

} from "../controllers/conversationController.js";

const router=express.Router();

router.use(protect);

router.get("/",getConversations);

router.post("/",createConversation);

router.get("/:id",getConversation);

router.patch("/:id",renameConversation);

router.delete("/:id",deleteConversation);

export default router;