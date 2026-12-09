"use strict";
/*
 * Copyright 2025 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCommonIncident = getCommonIncident;
const Constants_1 = require("../Constants");
async function getCommonIncident(processNode) {
    const children = await processNode.getChildren(Constants_1.SPINAL_TICKET_SERVICE_INCIDENT_SECTION_RELATION_NAME);
    if (children && children.length > 0) {
        const section = children[0];
        const sentences = await section.getChildren(Constants_1.SPINAL_TICKET_SERVICE_INCIDENT_RELATION_NAME);
        return sentences;
    }
    return [];
}
//# sourceMappingURL=getCommonIncident.js.map