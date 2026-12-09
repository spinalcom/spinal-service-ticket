"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketsFromNode = getTicketsFromNode;
const Constants_1 = require("../Constants");
async function getTicketsFromNode(node) {
    return node.getChildren([Constants_1.SPINAL_TICKET_SERVICE_TICKET_RELATION_NAME]);
}
//# sourceMappingURL=getTicketsFromNode.js.map