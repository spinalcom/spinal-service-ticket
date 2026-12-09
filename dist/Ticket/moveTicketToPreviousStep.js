"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moveTicketToPreviousStep = moveTicketToPreviousStep;
const addLogToTicketNode_1 = require("../Logs/addLogToTicketNode");
const getTicketInfo_1 = require("./getTicketInfo");
const moveTicketNode_1 = require("./moveTicketNode");
const Constants_1 = require("../Constants");
const getPreviousStepNode_1 = require("../Step/getPreviousStepNode");
const getStepFromProcessByStepId_1 = require("../Step/getStepFromProcessByStepId");
async function moveTicketToPreviousStep(contextNodeTicket, processNode, ticketNode, userInfo = {}) {
    const ticketInfo = await (0, getTicketInfo_1.getTicketInfo)(ticketNode, ['stepId']);
    if (ticketInfo.stepId) {
        const stepNode = await (0, getStepFromProcessByStepId_1.getStepFromProcessByStepId)(contextNodeTicket, processNode, ticketInfo.stepId);
        const previousStep = await (0, getPreviousStepNode_1.getPreviousStepNode)(processNode, stepNode, contextNodeTicket);
        if (previousStep) {
            await (0, moveTicketNode_1.moveTicketNode)(ticketNode, stepNode, previousStep, contextNodeTicket);
            await (0, addLogToTicketNode_1.addLogToTicketNode)(ticketNode, Constants_1.LOGS_EVENTS.moveToPrevious, userInfo, stepNode.info.id.get(), previousStep.info.id.get());
            return previousStep;
        }
    }
}
//# sourceMappingURL=moveTicketToPreviousStep.js.map