"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports._getArchive = _getArchive;
async function _getArchive(node, parentRelationNames, childNodeType) {
    const children = await node.getChildren(parentRelationNames);
    for (const child of children) {
        if (child.info.type.get() === childNodeType) {
            return child;
        }
    }
}
//# sourceMappingURL=_getArchive.js.map