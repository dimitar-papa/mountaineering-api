
import { writeJson } from '../src/utils/storage.js';
writeJson('users.json', { users: [] });
writeJson('events.json', { events: [] });
console.log('reset done');
