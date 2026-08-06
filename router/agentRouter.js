import { selectAgent } from "./routerAgent.js";

import { symptomAgent } from "../agents/symptomAgent.js";
import { drugAgent } from "../agents/drugAgent.js";
import { nutritionAgent } from "../agents/nutritionAgent.js";
import { mentalAgent } from "../agents/mentalAgent.js";
import { appointmentAgent } from "../agents/appointmentAgent.js";
import { emergencyAgent } from "../agents/emergencyAgent.js";

// export async function routeMessage(message) {
export async function routeMessage(
    message,
    history = []
) {

    const agent = await selectAgent(message, history);

    switch(agent){

        case "drug":
            return drugAgent(message, history);

        case "nutrition":
            return nutritionAgent(message, history);

        case "mental":
            return mentalAgent(message, history);

        case "appointment":
            return appointmentAgent(message, history);

        case "emergency":
            return emergencyAgent(message, history);

        default:
            return symptomAgent(message, history);
    }

}