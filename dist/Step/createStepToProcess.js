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
exports.createStepToProcess = createStepToProcess;
const getStepNodesFromProcess_1 = require("./getStepNodesFromProcess");
const insertStepNode_1 = require("./insertStepNode");
const _initializeStepNode_1 = require("./_initializeStepNode");
async function createStepToProcess(processNode, contextNodeTicket, name, color, order) {
    const steps = await (0, getStepNodesFromProcess_1.getStepNodesFromProcess)(processNode, contextNodeTicket);
    const max = Math.max(...steps.map((el) => el.info.order.get()));
    if (max === -Infinity) {
        order = 0;
    }
    else if (!order || max - order > 1) {
        order = max + 1;
    }
    if (order >= 0 && order <= max) {
        return (0, insertStepNode_1.insertStepNode)(contextNodeTicket, processNode, {
            name,
            color,
            order,
        });
    }
    else {
        return (0, _initializeStepNode_1._initializeStepNode)(name, color, order, processNode, contextNodeTicket);
    }
}
//# sourceMappingURL=createStepToProcess.js.map