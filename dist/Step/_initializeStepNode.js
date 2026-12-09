"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._initializeStepNode = _initializeStepNode;
const _modifyStepProcessId_1 = require("./_modifyStepProcessId");
const _createStepNode_1 = require("./_createStepNode");
const Constants_1 = require("../Constants");
const Errors_1 = require("../Errors");
async function _initializeStepNode(name, color, order, processNode, contextNodeTicket) {
    try {
        const stepNode = (0, _createStepNode_1._createStepNode)(name, color, order);
        await processNode.addChildInContext(stepNode, Constants_1.SPINAL_TICKET_SERVICE_STEP_RELATION_NAME, Constants_1.SPINAL_TICKET_SERVICE_STEP_RELATION_TYPE, contextNodeTicket);
        await (0, _modifyStepProcessId_1._modifyStepProcessId)(stepNode, processNode.info.id.get());
        return stepNode;
    }
    catch (e) {
        throw Error(Errors_1.CANNOT_ADD_STEP_TO_PROCESS + e);
    }
}
//# sourceMappingURL=_initializeStepNode.js.map