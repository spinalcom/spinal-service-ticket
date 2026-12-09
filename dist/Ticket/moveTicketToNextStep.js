"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moveTicketToNextStep = moveTicketToNextStep;
const addLogToTicketNode_1 = require("../Logs/addLogToTicketNode");
const getNextStepNode_1 = require("../Step/getNextStepNode");
const getStepNodesFromProcess_1 = require("../Step/getStepNodesFromProcess");
const getTicketInfo_1 = require("./getTicketInfo");
const moveTicketNode_1 = require("./moveTicketNode");
const Constants_1 = require("../Constants");
async function moveTicketToNextStep(contextNodeTicket, processNode, ticketNode, userInfo = {}) {
    const ticketInfo = await (0, getTicketInfo_1.getTicketInfo)(ticketNode, ['stepId']);
    if (ticketInfo.stepId) {
        const steps = await (0, getStepNodesFromProcess_1.getStepNodesFromProcess)(processNode, contextNodeTicket);
        const stepNode = steps.find((el) => el.info.id.get() === ticketInfo.stepId);
        const nextStep = await (0, getNextStepNode_1.getNextStepNode)(processNode, stepNode, contextNodeTicket);
        if (nextStep) {
            await (0, moveTicketNode_1.moveTicketNode)(ticketNode, stepNode, nextStep, contextNodeTicket);
            await (0, addLogToTicketNode_1.addLogToTicketNode)(ticketNode, Constants_1.LOGS_EVENTS.moveToNext, userInfo, stepNode.info.id.get(), nextStep.info.id.get());
            return nextStep;
        }
    }
}
//# sourceMappingURL=moveTicketToNextStep.js.map