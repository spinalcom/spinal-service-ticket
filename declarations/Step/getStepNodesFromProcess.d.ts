import type { SpinalContext, SpinalNode } from 'spinal-model-graph';
import type { TicketStepNode } from '../interfaces/ITicketStepNode';
/** Only the children linked by the step relation. */
export declare function getStepNodesFromProcess(processNode: SpinalNode, contextNodeTicket: SpinalContext): Promise<TicketStepNode[]>;
