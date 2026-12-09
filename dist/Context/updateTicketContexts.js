"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTicketContexts = updateTicketContexts;
async function updateTicketContexts(contextNode, newInfo) {
    if (newInfo.name && newInfo.name.trim().length === 0)
        throw new Error('Context name must have at less 1 character');
    if (contextNode) {
        if (newInfo.name && newInfo.name.trim().length > 0)
            contextNode.info.name.set(newInfo.name);
    }
}
//# sourceMappingURL=updateTicketContexts.js.map