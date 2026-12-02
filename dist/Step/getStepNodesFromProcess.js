"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStepNodesFromProcess = void 0;
const Constants_1 = require("../Constants");
/** Only the children linked by the step relation. */
function getStepNodesFromProcess(processNode, contextNodeTicket) {
    return processNode.getChildrenInContext(contextNodeTicket, Constants_1.SPINAL_TICKET_SERVICE_STEP_RELATION_NAME);
}
exports.getStepNodesFromProcess = getStepNodesFromProcess;
//# sourceMappingURL=getStepNodesFromProcess.js.map