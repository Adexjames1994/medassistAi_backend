// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import { symptomAgent } from "./agents/symptomAgent.js";
// import chatRoutes from "./routes/chatRoutes.js";
// import mongoose from "mongoose";

// dotenv.config();

// const app = express();


// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log("Mongo Connected"))
// .catch(console.error);
// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => {
//     res.json({
//         success: true,
//         message: "MedAssist AI Backend Running"
//     });
// });

// app.use("/api/chat", chatRoutes);

// app.get("/test", async (req, res) => {
//   const response = await symptomAgent(
//     "I have headache and fever."
//   );


//   res.json({
//     reply: response,
//   });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on ${PORT}`);
// });

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { symptomAgent } from "./agents/symptomAgent.js";
import chatRoutes from "./routes/chatRoutes.js";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import conversationRoutes from "./routes/conversationRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Global Middleware
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// 2. Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Mongo Connected"))
    .catch((err) => console.error("MongoDB Connection Error:", err));

// 3. Base Routes
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "MedAssist AI Backend Running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/conversations", conversationRoutes);

// 4. Test Route (With Safety Error Handling)
app.get("/test", async (req, res) => {
    try {
        const response = await symptomAgent("I have headache and fever.");
        res.json({
            success: true,
            reply: response,
        });
    } catch (error) {
        console.error("Symptom Agent Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to process symptom analysis",
            error: error.message
        });
    }
});

// 5. Server Start
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
