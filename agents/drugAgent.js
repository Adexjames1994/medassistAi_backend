// drugAgent.js

import { generateResponse } from "../services/openai.js";

const SYSTEM_PROMPT = `
You are MedAssist AI's Drug Information Agent.

Responsibilities:

- Explain medications.
- Explain side effects.
- Explain precautions.
- Never prescribe medicine.
- Recommend consulting a healthcare professional for personalized advice.
`;

// export async function drugAgent(message){
//     return generateResponse(
//         SYSTEM_PROMPT,
//         message
//     );
// }


export async function drugAgent(message, history = []) {
    return generateResponse(
        SYSTEM_PROMPT,
        message,
        history
    );
}