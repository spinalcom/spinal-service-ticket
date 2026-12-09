"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moveTicketToStep = moveTicketToStep;
const moveTicketNode_1 = require("./moveTicketNode");
const addLogToTicketNode_1 = require("../Logs/addLogToTicketNode");
const old_constants_1 = require("../old_constants");
async function moveTicketToStep(ticketNode, stepNodeOrigin, stepNodeTarget, contextNodeTicket) {
    await (0, moveTicketNode_1.moveTicketNode)(ticketNode, stepNodeOrigin, stepNodeTarget, contextNodeTicket);
    await (0, addLogToTicketNode_1.addLogToTicketNode)(ticketNode, old_constants_1.LOGS_EVENTS.move, undefined, stepNodeOrigin.info.id.get(), stepNodeTarget.info.id.get());
}
//# sourceMappingURL=moveTicketToStep.js.map