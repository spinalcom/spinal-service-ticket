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
exports.removeStepFromProcess = removeStepFromProcess;
const getSuperiorsStepNodes_1 = require("./getSuperiorsStepNodes");
async function removeStepFromProcess(processNode, contextNodeTicket, stepNode) {
    const steps = await (0, getSuperiorsStepNodes_1.getSuperiorsStepNodes)(contextNodeTicket, processNode, stepNode.info.order.get(), true);
    await stepNode.removeFromGraph();
    for (const step of steps) {
        step.info.order.set(step.info.order.get() - 1);
    }
    return stepNode;
}
//# sourceMappingURL=removeStepFromProcess.js.map