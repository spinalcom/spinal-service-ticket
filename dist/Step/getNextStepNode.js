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
exports.getNextStepNode = getNextStepNode;
exports.getNextStepNodeByStepId = getNextStepNodeByStepId;
const getStepNodesFromProcess_1 = require("./getStepNodesFromProcess");
async function getNextStepNode(processNode, stepNode, contextNodeTicket) {
    var _a, _b;
    if (stepNode && ((_b = (_a = stepNode === null || stepNode === void 0 ? void 0 : stepNode.info) === null || _a === void 0 ? void 0 : _a.order) === null || _b === void 0 ? void 0 : _b.get()) >= 0) {
        const steps = await (0, getStepNodesFromProcess_1.getStepNodesFromProcess)(processNode, contextNodeTicket);
        const nextOrder = parseInt(stepNode.info.order.get()) + 1;
        return steps.find((el) => el.info.order.get() == nextOrder);
    }
}
async function getNextStepNodeByStepId(processNode, stepId, contextNodeTicket) {
    var _a, _b;
    if (!stepId)
        return undefined;
    const steps = await (0, getStepNodesFromProcess_1.getStepNodesFromProcess)(processNode, contextNodeTicket);
    const stepNode = steps.find((el) => el.info.id.get() === stepId);
    if (stepNode && ((_b = (_a = stepNode === null || stepNode === void 0 ? void 0 : stepNode.info) === null || _a === void 0 ? void 0 : _a.order) === null || _b === void 0 ? void 0 : _b.get()) >= 0) {
        const nextOrder = stepNode.info.order.get() + 1;
        return steps.find((el) => el.info.order.get() == nextOrder);
    }
}
//# sourceMappingURL=getNextStepNode.js.map