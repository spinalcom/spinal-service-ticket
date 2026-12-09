"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAlarmsFromNode = getAlarmsFromNode;
const Constants_1 = require("../Constants");
function getAlarmsFromNode(node) {
    return node.getChildren([Constants_1.ALARM_RELATION_NAME]);
}
//# sourceMappingURL=getAlarmsFromNode.js.map