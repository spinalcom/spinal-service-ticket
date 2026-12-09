"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._createArchivedStep = _createArchivedStep;
const _initializeStepNode_1 = require("./_initializeStepNode");
const getStepNodesFromProcess_1 = require("./getStepNodesFromProcess");
const Constants_1 = require("../Constants");
async function _createArchivedStep(processNode, contextNodeTicket) {
    const processSteps = await (0, getStepNodesFromProcess_1.getStepNodesFromProcess)(processNode, contextNodeTicket);
    const found = processSteps.find((el) => el.info.name.get() === Constants_1.ARCHIVED_STEP.name &&
        el.info.order.get() === Constants_1.ARCHIVED_STEP.order);
    if (found)
        return found;
    return (0, _initializeStepNode_1._initializeStepNode)(Constants_1.ARCHIVED_STEP.name, Constants_1.ARCHIVED_STEP.color, Constants_1.ARCHIVED_STEP.order, processNode, contextNodeTicket);
}
//# sourceMappingURL=_createArchivedStep.js.map