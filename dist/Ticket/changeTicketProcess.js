"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changeTicketProcess = changeTicketProcess;
const getTicketContextId_1 = require("./getTicketContextId");
const getFirstStepNode_1 = require("../Step/getFirstStepNode");
const GraphService_1 = require("../GraphService");
const getTicketInfo_1 = require("./getTicketInfo");
const addLogToTicketNode_1 = require("../Logs/addLogToTicketNode");
const _modifyTicketStepId_1 = require("./_modifyTicketStepId");
const Constants_1 = require("../Constants");
async function changeTicketProcess(ticketNode, newProcessNode, newContextTicketNode) {
    const ticketInfo = await (0, getTicketInfo_1.getTicketInfo)(ticketNode, ['stepId']);
    const oldContextId = (0, getTicketContextId_1.getTicketContextId)(ticketNode);
    const oldContextTicketNode = (0, GraphService_1.graphServiceGetRealNode)(oldContextId);
    const contextNodeTicket = newContextTicketNode || oldContextTicketNode;
    const toStepNode = await (0, getFirstStepNode_1.getFirstStepNode)(newProcessNode, contextNodeTicket);
    const fromStepNode = await getOldStep(ticketNode, oldContextTicketNode);
    if (contextNodeTicket === oldContextTicketNode) {
        await fromStepNode.removeChild(ticketNode, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_NAME, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_TYPE);
    }
    else {
        await removeFromContext(ticketNode, fromStepNode, oldContextTicketNode);
    }
    await toStepNode.addChildInContext(ticketNode, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_NAME, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_TYPE, contextNodeTicket);
    await (0, _modifyTicketStepId_1._modifyTicketStepId)(ticketNode, toStepNode.info.id.get());
    await (0, addLogToTicketNode_1.addLogToTicketNode)(ticketNode, Constants_1.LOGS_EVENTS.creation, {}, toStepNode === null || toStepNode === void 0 ? void 0 : toStepNode.info.id.get(), fromStepNode === null || fromStepNode === void 0 ? void 0 : fromStepNode.info.id.get());
    return ticketNode;
}
async function getOldStep(ticketNode, oldContextTicketNode) {
    const parents = await ticketNode.getParentsInContext(oldContextTicketNode);
    for (const parent of parents) {
        if (parent.info.type.get() === Constants_1.SPINAL_TICKET_SERVICE_STEP_TYPE) {
            return parent;
        }
    }
}
async function removeFromContext(ticketNode, fromStepNode, oldContextTicketNode) {
    try {
        await fromStepNode.removeChild(ticketNode, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_NAME, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_TYPE);
        ticketNode.removeContextId(oldContextTicketNode.info.id.get());
        return true;
    }
    catch (error) {
        return false;
    }
}
//# sourceMappingURL=changeTicketProcess.js.map