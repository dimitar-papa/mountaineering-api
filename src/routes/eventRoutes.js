import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createEvent, listAll, getEventById, listByStatus, searchByName, changeStatus, getStats } from '../models/eventRepo.js';

const router = Router();

/**
 * @swagger
 * /api/events:
 *   post:
 *     summary: Create a new mountaineering event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               routeName:
 *                 type: string
 *                 example: "Shar Planina Trek"
 *               routeLengthKm:
 *                 type: number
 *                 example: 12
 *               altitudeDiffM:
 *                 type: number
 *                 example: 800
 *               shortDescription:
 *                 type: string
 *                 example: "A scenic trek across Shar Planina"
 *               status:
 *                 type: string
 *                 enum: [completed, not_completed, active]
 *                 example: "active"
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-09-01"
 *     responses:
 *       201:
 *         description: Event created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
router.post('/', authRequired, (req, res) => {
  const evt = createEvent(req.body || {});
  res.status(201).json(evt);
});

/**
 * @swagger
 * /api/events:
 *   get:
 *     summary: Get all mountaineering events
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all events
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get('/', authRequired, (req, res) => {
  res.json(listAll());
});

/**
 * @swagger
 * /api/events/{id}:
 *   get:
 *     summary: Get a mountaineering event by ID
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event object
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       404:
 *         description: Event not found
 */
router.get('/:id', authRequired, (req, res) => {
  const evt = getEventById(req.params.id);
  if (!evt) return res.status(404).json({ error: 'Event not found' });
  res.json(evt);
});

/**
 * @swagger
 * /api/events/status/{status}:
 *   get:
 *     summary: List events by status
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: status
 *         required: true
 *         schema:
 *           type: string
 *           enum: [completed, not_completed, active]
 *         description: Event status
 *     responses:
 *       200:
 *         description: List of events with the given status
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 */
router.get('/status/:status', authRequired, (req, res) => {
  res.json(listByStatus(req.params.status));
});

/**
 * @swagger
 * /api/events/{id}/status:
 *   patch:
 *     summary: Change the status of an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Event ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               newStatus:
 *                 type: string
 *                 enum: [completed, not_completed, active]
 *               completedDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Updated event object
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *       404:
 *         description: Event not found
 */
router.patch('/:id/status', authRequired, (req, res) => {
  const { newStatus, completedDate } = req.body || {};
  const evt = changeStatus(req.params.id, newStatus, completedDate);
  if (!evt) return res.status(404).json({ error: 'Event not found' });
  res.json(evt);
});

export default router;