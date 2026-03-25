
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config.js';
const blacklist = new Set();
export const issueToken = (payload) => jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });
export const addToBlacklist = (token) => blacklist.add(token);
export const authRequired = (req,res,next) => {
  const a = req.headers['authorization']||''; const token = a.startsWith('Bearer ')?a.slice(7):null;
  if(!token) return res.status(401).json({error:'Missing token'});
  if(blacklist.has(token)) return res.status(401).json({error:'Revoked'});
  try { req.user = jwt.verify(token, JWT_SECRET); next(); } catch(e){ return res.status(401).json({error:'Invalid token'}); }
};
export const verifyTokenFromHeaders = (headers) => {
  const a = (headers && (headers.Authorization||headers.authorization))||''; const token = a.startsWith('Bearer ')?a.slice(7):null;
  if(!token || blacklist.has(token)) throw new Error('Unauthorized');
  return jwt.verify(token, JWT_SECRET);
};
