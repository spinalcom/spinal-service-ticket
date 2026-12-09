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
exports.archiveTickets = archiveTickets;
const addLogToTicketNode_1 = require("../Logs/addLogToTicketNode");
const moveTicketNode_1 = require("./moveTicketNode");
const getStepNodesFromProcess_1 = require("../Step/getStepNodesFromProcess");
const getTicketInfo_1 = require("./getTicketInfo");
const getStepFromProcessByStepId_1 = require("../Step/getStepFromProcessByStepId");
const _initializeStepNode_1 = require("../Step/_initializeStepNode");
const Constants_1 = require("../Constants");
async function archiveTickets(contextNodeTicket, processNode, ticketNode, userInfo = {}) {
    const achiveStep = await createArchivedStep(processNode, contextNodeTicket);
    const ticketInfo = await (0, getTicketInfo_1.getTicketInfo)(ticketNode, ['stepId']);
    if (ticketInfo && achiveStep) {
        const currentStep = await (0, getStepFromProcessByStepId_1.getStepFromProcessByStepId)(contextNodeTicket, processNode, ticketInfo.stepId);
        await (0, moveTicketNode_1.moveTicketNode)(ticketNode, currentStep, achiveStep, contextNodeTicket);
        await (0, addLogToTicketNode_1.addLogToTicketNode)(ticketNode, Constants_1.LOGS_EVENTS.archived, userInfo, currentStep.info.id.get(), achiveStep.info.id.get());
        return achiveStep;
    }
}
async function createArchivedStep(processNode, contextNodeTicket) {
    const result = await (0, getStepNodesFromProcess_1.getStepNodesFromProcess)(processNode, contextNodeTicket);
    const found = result.find((el) => el.info.name.get() === Constants_1.ARCHIVED_STEP.name &&
        el.info.order.get() === Constants_1.ARCHIVED_STEP.order);
    if (found)
        return found;
    return (0, _initializeStepNode_1._initializeStepNode)(Constants_1.ARCHIVED_STEP.name, Constants_1.ARCHIVED_STEP.color, Constants_1.ARCHIVED_STEP.order, processNode, contextNodeTicket);
}
//# sourceMappingURL=archiveTickets.js.map