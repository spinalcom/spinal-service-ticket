"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unarchiveTicket = unarchiveTicket;
const addLogToTicketNode_1 = require("../Logs/addLogToTicketNode");
const moveTicketNode_1 = require("./moveTicketNode");
const Constants_1 = require("../Constants");
const getTicketInfo_1 = require("./getTicketInfo");
const getStepFromProcessByStepId_1 = require("../Step/getStepFromProcessByStepId");
const getFirstStepNode_1 = require("../Step/getFirstStepNode");
async function unarchiveTicket(contextNodeTicket, processNode, ticketNode, userInfo = {}) {
    const ticketInfo = await (0, getTicketInfo_1.getTicketInfo)(ticketNode, ['stepId']);
    const firstStep = await (0, getFirstStepNode_1.getFirstStepNode)(processNode, contextNodeTicket);
    if (ticketInfo && firstStep) {
        const currentStep = await (0, getStepFromProcessByStepId_1.getStepFromProcessByStepId)(contextNodeTicket, processNode, ticketInfo.stepId);
        await (0, moveTicketNode_1.moveTicketNode)(ticketNode, currentStep, firstStep, contextNodeTicket);
        await (0, addLogToTicketNode_1.addLogToTicketNode)(ticketNode, Constants_1.LOGS_EVENTS.unarchive, userInfo, currentStep.info.id.get(), firstStep.info.id.get());
        return firstStep;
    }
}
//# sourceMappingURL=unarchiveTicket.js.map