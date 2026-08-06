// import { routeMessage } from "../router/agentRouter.js";
// import Conversation from "../models/Conversation.js";

// export async function chat(req, res) {
//     try {
//         const { message } = req.body;

//         if (!message) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Message is required"
//             });
//         }

//         // const reply = await routeMessage(message);
//         const history = await Conversation.findOne({
//             userId
//         });

//         const reply = await routeMessage(
//             message,
//             history.messages
//         );

//         res.json({
//             success: true,
//             reply
//         });

//     } catch (error) {
//         console.error(error);

//         res.status(500).json({
//             success: false,
//             message: "Internal Server Error"
//         });
//     }
// }

import Conversation from "../models/Conversation.js";
import { routeMessage } from "../router/agentRouter.js";

export async function chat(req, res) {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required"
            });
        }

        // const userId = "test-user";
        const userId = req.user._id;

        const conversation = await Conversation.findOne({
            userId
        });

        const history = conversation?.messages || [];

        const reply = await routeMessage(
            message,
            history
        );

        history.push({
            role: "user",
            content: message
        });

        history.push({
            role: "assistant",
            content: reply
        });

        await Conversation.findOneAndUpdate(
            { userId },
            {
                userId,
                messages: history
            },
            {
                upsert: true,
                new: true
            }
        );

        res.json({
            success: true,
            reply
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}