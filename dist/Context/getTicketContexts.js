"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTicketContexts = getTicketContexts;
const GraphService_1 = require("../GraphService");
const Constants_1 = require("../Constants");
async function getTicketContexts(name) {
    const contexts = await (0, GraphService_1.graphServiceGetContextWithType)(Constants_1.SERVICE_TYPE);
    if (name && name.trim().length > 0) {
        return contexts.find((el) => el.info.name.get() === name);
    }
    return contexts;
}
//# sourceMappingURL=getTicketContexts.js.map