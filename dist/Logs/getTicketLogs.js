"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketLogs = getTicketLogs;
const Constants_1 = require("../Constants");
async function getTicketLogs(ticketNode) {
    const logs = await ticketNode.getChildren(Constants_1.SPINAL_TICKET_SERVICE_LOG_RELATION_NAME);
    const elements = await Promise.all(logs.map((el) => el.element.load()));
    return elements.map((el) => {
        const res = el.get();
        if (typeof res.action == 'undefined')
            res.action = Constants_1.EVENTS_TO_LOG[res.event];
        return res;
    });
}
//# sourceMappingURL=getTicketLogs.js.map