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
exports.graphServiceGetGraph = graphServiceGetGraph;
exports.graphServiceAddContext = graphServiceAddContext;
exports.graphServiceGetContextWithType = graphServiceGetContextWithType;
exports.graphServiceAddNode = graphServiceAddNode;
exports.graphServiceGetRef = graphServiceGetRef;
exports.graphServiceGetInfo = graphServiceGetInfo;
exports.graphServiceGetRealNode = graphServiceGetRealNode;
const spinal_env_viewer_graph_service_1 = require("spinal-env-viewer-graph-service");
const spinal_model_graph_1 = require("spinal-model-graph");
function graphServiceGetGraph() {
    return spinal_env_viewer_graph_service_1.SpinalGraphService.getGraph();
}
async function graphServiceAddContext(contextName, contextType, elt) {
    const graph = graphServiceGetGraph();
    const context = new spinal_model_graph_1.SpinalContext(contextName, contextType, elt);
    await graph.addContext(context);
    graphServiceAddNode(context);
    return context;
}
async function graphServiceGetContextWithType(contextType) {
    const graph = graphServiceGetGraph();
    const contexts = await graph.getChildren();
    return contexts.filter((context) => context instanceof spinal_model_graph_1.SpinalContext &&
        context.getType().get() === contextType);
}
function graphServiceAddNode(node) {
    if (node)
        spinal_env_viewer_graph_service_1.SpinalGraphService._addNode(node);
}
function graphServiceGetRef(node) {
    if (node) {
        spinal_env_viewer_graph_service_1.SpinalGraphService._addNode(node);
        return spinal_env_viewer_graph_service_1.SpinalGraphService.getInfo(node.info.id.get());
    }
}
function graphServiceGetInfo(node) {
    if (node) {
        spinal_env_viewer_graph_service_1.SpinalGraphService._addNode(node);
        return node.info.get();
    }
}
function graphServiceGetRealNode(id) {
    return spinal_env_viewer_graph_service_1.SpinalGraphService.getRealNode(id);
}
//# sourceMappingURL=GraphService.js.map