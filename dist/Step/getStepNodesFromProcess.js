"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStepNodesFromProcess = getStepNodesFromProcess;
function getStepNodesFromProcess(processNode, contextNodeTicket) {
    return processNode.getChildrenInContext(contextNodeTicket);
}
//# sourceMappingURL=getStepNodesFromProcess.js.map