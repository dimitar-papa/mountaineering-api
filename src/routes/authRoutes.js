import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { issueToken, addToBlacklist } from '../middleware/auth.js';
import { writeJson, readJson } from '../utils/storage.js';
import { v4 as uuidv4 } from 'uuid';

const FILE = 'users.json';
const router = Router();

const ensure = () => {
  let d = readJson(FILE);
  if (!d) { d = { users: [] }; writeJson(FILE, d); }
  return d;
};

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: "alice"
 *               password:
 *                 type: string
 *                 example: "mypassword"
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 username:
 *                   type: string
 */
router.post('/register', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  const d = ensure();
  if (d.users.find(u => u.username === username)) return res.status(400).json({ error: 'Already exists' });
  const h = await bcrypt.hash(password, 10);
  const u = { id: uuidv4(), username, passwordHash: h, createdAt: new Date().toISOString() };
  d.users.push(u);
  writeJson(FILE, d);
  res.status(201).json({ id: u.id, username: u.username });
});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: "alice"
 *               password:
 *                 type: string
 *                 example: "mypassword"
 *     responses:
 *       200:
 *         description: User logged in successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     username:
 *                       type: string
 */
router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  const d = ensure();
  const u = d.users.find(x => x.username === username);
  if (!u) return res.status(401).json({ error: 'Invalid' });
  const ok = await bcrypt.compare(password, u.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid' });
  const token = issueToken({ sub: u.id, username: u.username });
  res.json({ token, user: { id: u.id, username: u.username } });
});

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout the current user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User logged out successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "logged out"
 */
router.post('/logout', (req, res) => {
  const a = req.headers['authorization'] || '';
  const token = a.startsWith('Bearer ') ? a.slice(7) : null;
  if (token) addToBlacklist(token);
  res.json({ message: 'logged out' });
});

export default router;
