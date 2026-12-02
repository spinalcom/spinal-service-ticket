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

import type { SpinalContext, SpinalNode } from 'spinal-model-graph';
import { SPINAL_TICKET_SERVICE_PROCESS_RELATION_NAME } from '../Constants';

/**
 * Only the children linked by the process relation: any other node added to
 * the ticket context (e.g. a BmsNetwork) is not a process.
 * SpinalContext.getChildrenInContext() takes no relation filter, hence getChildren().
 */
export async function getAllTicketProcess(
  contextNodeTicket: SpinalContext
): Promise<SpinalNode[]> {
  const children = await contextNodeTicket.getChildren(
    SPINAL_TICKET_SERVICE_PROCESS_RELATION_NAME
  );
  return children.filter((node) => node.belongsToContext(contextNodeTicket));
}
