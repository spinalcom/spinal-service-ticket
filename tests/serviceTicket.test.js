/*
 * Copyright 2026 SpinalCom - www.spinalcom.com
 *
 *  This file is part of SpinalCore.
 *
 *  Please read all of the following terms and conditions
 *  of the Free Software license Agreement ("Agreement")
 *  carefully.
 *
 *  This Agreement is a legally binding contract between
 *  the Licensee (as defined below) and SpinalCom that
 *  sets forth the terms and conditions that govern your
 *  use of the Program. By installing and/or using the
 *  Program, you agree to abide by all the terms and
 *  conditions stated or referenced herein.
 *
 *  If you do not agree to abide by these terms and
 *  conditions, do not demonstrate your acceptance and do
 *  not install or use the Program.
 *  You should have received a copy of the license along
 *  with this file. If not, see
 *  <http://resources.spinalcom.com/licenses.pdf>.
 */

// Runs on the built dist/ with an in-memory graph (no hub): `npm run build && npm test`
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { SpinalGraphService } = require('spinal-env-viewer-graph-service');
const { SpinalGraph, SpinalNode } = require('spinal-model-graph');
const lib = require('../dist');

const svc = lib.spinalServiceTicket;
const stepName = (id) => SpinalGraphService.getInfo(id).name.get();

test('process, steps, ticket moves, logs, archive', async () => {
  await SpinalGraphService.setGraph(new SpinalGraph('graph'));
  const room = new SpinalNode('Room 1', 'geographicRoom');
  SpinalGraphService._addNode(room);
  const roomId = room.info.id.get();

  const ctx = await svc.createContext('Tickets', [
    { name: 'Declared', color: '#ff0000', order: 0 },
    { name: 'In progress', color: '#00ff00', order: 1 },
  ]);
  const ctxId = ctx.info.id.get();
  assert.equal(ctx.info.type.get(), lib.SERVICE_TYPE);
  assert.equal(ctx.info.subType.get(), 'Ticket');

  const procId = await svc.createProcess('Process A', ctxId);
  const steps = await svc.getStepsFromProcess(procId, ctxId);
  assert.deepEqual(
    steps.map((s) => [s.name.get(), s.order.get()]),
    [['Declared', 0], ['In progress', 1], ['Archived', -1]]
  );
  const extraId = await svc.addStep(procId, ctxId, 'Extra', '#0000ff', 5);
  await svc.insertStep(ctxId, procId, { name: 'Inserted', color: '#123456', order: 2 });
  assert.equal(SpinalGraphService.getInfo(extraId).order.get(), 6);

  const firstId = await svc.getFirstStep(procId, ctxId);
  assert.equal(stepName(firstId), 'Declared');
  assert.equal((await svc.getNextStep(procId, firstId, ctxId)).name.get(), 'In progress');
  assert.equal(await svc.getPreviousStep(procId, firstId, ctxId), undefined);

  const ticketId = await svc.addTicket(
    { name: 'Ticket 1', description: 'leak', priority: 1, user: { username: 'bob', userId: 1 } },
    procId, ctxId, roomId
  );
  const ticket = SpinalGraphService.getRealNode(ticketId);
  const info = await lib.getTicketInfo(ticket, ['name', 'priority', 'stepId']);
  assert.deepEqual(info, { name: 'Ticket 1', priority: '1', stepId: firstId });
  assert.deepEqual((await svc.getTicketsFromStep(firstId)).map((t) => t.name.get()), ['Ticket 1']);
  assert.equal((await svc.getTicketsFromNode(roomId)).length, 1);

  assert.equal((await svc.moveTicketToNextStep(ctxId, procId, ticketId, { username: 'bob' })).name, 'In progress');
  assert.equal((await svc.moveTicketToNextStep(ctxId, procId, ticketId, { username: 'bob' })).name, 'Inserted');
  assert.equal((await svc.moveTicketToPreviousStep(ctxId, procId, ticketId, { username: 'bob' })).name, 'In progress');
  const cur = await lib.getStepFromTicket(ticket, ctx);
  await svc.moveTicketToStep(ticketId, cur.info.id.get(), extraId, ctxId);
  assert.equal((await lib.getStepFromTicket(ticket, ctx)).info.name.get(), 'Extra');

  assert.equal(await svc.addLogToTicket(ticketId, 3, { username: 'eve' }, firstId, extraId), true);
  const logs = await svc.getLogs(ticketId);
  assert.deepEqual(logs.map((l) => l.event), [1, 2, 2, 3, 6, 3]);

  const archived = await svc.ArchiveTickets(ctxId, procId, ticketId, { username: 'bob' });
  assert.equal(archived.name, 'Archived');
  const back = await svc.unarchiveTicket(ctxId, procId, ticketId, { username: 'bob' });
  assert.equal(back.name, 'Declared');

  const t2 = await svc.addTicket({ name: 'Ticket 2' }, procId, ctxId, roomId);
  await svc.archiveTicketFromProcess(t2, procId, Date.UTC(2026, 0, 15));
  const fromArchive = await svc.getTicketsFromArchive(procId, Date.UTC(2026, 0, 1), Date.UTC(2026, 1, 1));
  assert.deepEqual(fromArchive.map((n) => n.info.name.get()), ['Ticket 2']);
});
