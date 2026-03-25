
import { readJson, writeJson } from '../utils/storage.js';
import { v4 as uuidv4 } from 'uuid';
const FILE = 'events.json';
const ensure = () => {
  let data = readJson(FILE);
  if (!data) { data = { events: [] }; writeJson(FILE, data); }
  return data;
};
export const createEvent = (e) => {
  const d = ensure();
  const now = new Date().toISOString();
  const ev = { id: uuidv4(), routeName: e.routeName, routeLengthKm: e.routeLengthKm, altitudeDiffM: e.altitudeDiffM, shortDescription: e.shortDescription||'', status: e.status, date: e.date||null, createdAt: now, updatedAt: now };
  d.events.push(ev); writeJson(FILE, d); return ev;
};
export const listAll = () => ensure().events;
export const getEventById = (id) => ensure().events.find(x=>x.id===id) || null;
export const listByStatus = (status) => ensure().events.filter(x=>x.status===status);
export const searchByName = (q) => ensure().events.filter(x=>x.routeName.toLowerCase().includes(q.toLowerCase()));
export const changeStatus = (id,newStatus, completedDate=null) => {
  const d = ensure(); const i = d.events.findIndex(x=>x.id===id); if(i===-1) return null;
  d.events[i].status=newStatus; if(newStatus==='completed' && completedDate) d.events[i].date=completedDate; d.events[i].updatedAt=new Date().toISOString(); writeJson(FILE,d); return d.events[i];
};
export const getStats = () => {
  const ev = ensure().events;
  const stats = { completed:0, not_completed:0, active:0, totalLengthKm:0, totalAltitudeDiffM:0 };
  ev.forEach(e=>{ stats[e.status]= (stats[e.status]||0)+1; stats.totalLengthKm += e.routeLengthKm||0; stats.totalAltitudeDiffM += e.altitudeDiffM||0; });
  return stats;
};
