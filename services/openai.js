// import OpenAI from "openai";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function generateResponse(systemPrompt, userMessage) {
//   try {
//     const response = await client.responses.create({
//       model: "gpt-5",
//       instructions: systemPrompt,
//       input: userMessage,
//       temperature: 0.3,
//     });

//     return response.output_text;
//   } catch (error) {
//     console.error("OpenAI Error:", error);

//     throw new Error("Unable to generate AI response.");
//   }
// }

// import "dotenv/config";
// import OpenAI from "openai";

// console.log("OPENAI_API_KEY:", process.env.OPENAI_API_KEY);

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function generateResponse(systemPrompt, userMessage) {
//   try {
//     const response = await client.responses.create({
//       model: "gpt-5",
//       instructions: systemPrompt,
//       input: userMessage,
//     });

//     return response.output_text;
//   } catch (error) {
//     console.error(error);
//     throw new Error("Unable to generate AI response.");
//   }
// }

import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
});

// export async function generateResponse(systemPrompt, userMessage) {
export async function generateResponse(
    systemPrompt,
    userMessage,
    history = []
) {
    try {
        const response = await client.chat.completions.create({
            model: "openrouter/free",
            //   messages: [
            //     {
            //       role: "system",
            //       content: systemPrompt,
            //     },
            //     {
            //       role: "user",
            //       content: userMessage,
            //     },
            //   ],
            messages: [

                {
                    role: "system",
                    content: systemPrompt
                },

                ...history,

                {
                    role: "user",
                    content: userMessage
                }

            ],

            temperature: 0.3,
        });

        return response.choices[0].message.content;
    } catch (error) {
        console.error(error.response?.data || error);
        throw new Error("Unable to generate AI response.");
    }
}