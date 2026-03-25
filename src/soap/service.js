
import soap from 'soap';
import fs from 'fs';
import path from 'path';
import http from 'http';
import { SOAP_PORT } from '../config.js';
import { verifyTokenFromHeaders } from '../middleware/auth.js';
import { getEventById, listByStatus, searchByName, changeStatus, getStats } from '../models/eventRepo.js';
const wsdl = fs.readFileSync(path.join(process.cwd(), 'src/soap/wsdl/mountaineering.wsdl'),'utf-8');
const service = { MountaineeringService: { MountaineeringPort: {
  getEventById(args, cb, headers, req){ try{ verifyTokenFromHeaders(req.headers); }catch(e){ return cb({Fault:{faultstring:e.message}}); } const evt = getEventById(args.id); return cb(null, { event: evt||{} }); },
  listEventsByStatus(args, cb, headers, req){ try{ verifyTokenFromHeaders(req.headers); }catch(e){ return cb({Fault:{faultstring:e.message}}); } const list = listByStatus(args.status); return cb(null,{ events: { event: list } }); },
  searchEventsByName(args, cb, headers, req){ try{ verifyTokenFromHeaders(req.headers); }catch(e){ return cb({Fault:{faultstring:e.message}}); } const list = searchByName(args.query||''); return cb(null,{ events:{ event: list } }); },
  changeEventStatus(args, cb, headers, req){ try{ verifyTokenFromHeaders(req.headers); }catch(e){ return cb({Fault:{faultstring:e.message}}); } const updated = changeStatus(args.id, args.newStatus, args.completedDate||null); return cb(null,{ event: updated||{} }); },
  getEventStats(args, cb, headers, req){ try{ verifyTokenFromHeaders(req.headers); }catch(e){ return cb({Fault:{faultstring:e.message}}); } const stats = getStats(); return cb(null,{ stats }); }
}}};
export const startSoapServer = () => {
  const server = http.createServer((req,res)=>res.end('SOAP running'));
  server.listen(SOAP_PORT);
  soap.listen(server, '/wsdl', service, wsdl);
  console.log('[SOAP] Listening on port ' + SOAP_PORT + ' /wsdl?wsdl');
};
