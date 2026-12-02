import type { SpinalContext, SpinalNode } from 'spinal-model-graph';
/**
 * Only the children linked by the process relation: any other node added to
 * the ticket context (e.g. a BmsNetwork) is not a process.
 * SpinalContext.getChildrenInContext() takes no relation filter, hence getChildren().
 */
export declare function getAllTicketProcess(contextNodeTicket: SpinalContext): Promise<SpinalNode[]>;
