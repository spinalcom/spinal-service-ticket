"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStepNodesFromProcess = getStepNodesFromProcess;
const Constants_1 = require("../Constants");
/** Only the children linked by the step relation. */
function getStepNodesFromProcess(processNode, contextNodeTicket) {
    return processNode.getChildrenInContext(contextNodeTicket, Constants_1.SPINAL_TICKET_SERVICE_STEP_RELATION_NAME);
}
//# sourceMappingURL=getStepNodesFromProcess.js.map