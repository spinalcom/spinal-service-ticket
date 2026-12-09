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
exports.addStepNodeToProcess = addStepNodeToProcess;
const _modifyStepProcessId_1 = require("./_modifyStepProcessId");
const Constants_1 = require("../Constants");
const Errors_1 = require("../Errors");
async function addStepNodeToProcess(stepNode, processNode, contextNodeTicket) {
    try {
        await processNode.addChildInContext(stepNode, Constants_1.SPINAL_TICKET_SERVICE_STEP_RELATION_NAME, Constants_1.SPINAL_TICKET_SERVICE_STEP_RELATION_TYPE, contextNodeTicket);
        (0, _modifyStepProcessId_1._modifyStepProcessId)(stepNode, processNode.info.id.get());
    }
    catch (error) {
        throw Error(Errors_1.CANNOT_ADD_STEP_TO_PROCESS + error);
    }
}
//# sourceMappingURL=addStepNodeToProcess.js.map