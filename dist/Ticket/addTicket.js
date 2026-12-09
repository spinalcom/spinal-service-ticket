"use strict";
/*
 * Copyright 2025 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTicket = addTicket;
const spinal_model_graph_1 = require("spinal-model-graph");
const getFirstStepNode_1 = require("../Step/getFirstStepNode");
const addLogToTicketNode_1 = require("../Logs/addLogToTicketNode");
const Constants_1 = require("../Constants");
const updateTicketAttributes_1 = require("./updateTicketAttributes");
async function addTicket(ticketInfo, processNode, contextNodeTicket, targetNode, ticketType = 'Ticket', existingTicketNode) {
    const stepNode = await (0, getFirstStepNode_1.getFirstStepNode)(processNode, contextNodeTicket);
    ticketInfo.processId = processNode.info.id.get();
    ticketInfo.stepId = stepNode.info.id.get();
    ticketInfo.contextId = contextNodeTicket.info.id.get();
    Object.assign(ticketInfo, {
        creationDate: Date.now().toString(),
    });
    const ticketNode = await createTicketNode(ticketInfo, existingTicketNode);
    await stepNode.addChildInContext(ticketNode, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_NAME, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_TYPE, contextNodeTicket);
    await targetNode.addChild(ticketNode, ticketType == 'Alarm'
        ? Constants_1.ALARM_RELATION_NAME
        : Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_NAME, Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_TYPE);
    const userInfo = ticketInfo.user ? ticketInfo.user : {};
    await (0, addLogToTicketNode_1.addLogToTicketNode)(ticketNode, Constants_1.LOGS_EVENTS.creation, userInfo, stepNode.info.id.get());
    return ticketNode;
}
async function createTicketNode(elementInfo, existingTicketNode) {
    if (!elementInfo.declarer_id)
        elementInfo.declarer_id = 'unknow';
    const ticket = existingTicketNode !== null && existingTicketNode !== void 0 ? existingTicketNode : new spinal_model_graph_1.SpinalNode(elementInfo.name, Constants_1.SPINAL_TICKET_SERVICE_TICKET_TYPE);
    await (0, updateTicketAttributes_1.updateTicketAttributes)(ticket, elementInfo);
    return ticket;
}
//# sourceMappingURL=addTicket.js.map