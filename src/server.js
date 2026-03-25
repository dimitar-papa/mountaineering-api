import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import swaggerJsDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import authRoutes from './routes/authRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import { startSoapServer } from './soap/service.js';

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors());

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Mountaineering Expeditions API',
      version: '1.0.0',
      description: 'API for managing mountaineering expeditions and events',
    },
    servers: [
      { url: 'http://localhost:4000' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [
      { bearerAuth: [] }
    ],
    paths: {
      '/soap/getEventById': {
        post: {
          summary: 'Get a mountaineering event by ID (SOAP)',
          requestBody: {
            required: true,
            content: {
              'application/xml': {
                schema: {
                  type: 'string',
                  example:
`<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:mount="http://localhost:4001/">
  <soapenv:Header/>
  <soapenv:Body>
     <mount:getEventById>
        <id>1</id>
     </mount:getEventById>
  </soapenv:Body>
</soapenv:Envelope>`
                }
              }
            }
          },
          responses: {
            200: {
              description: 'SOAP response',
              content: {
                'application/xml': { schema: { type: 'string' } }
              }
            }
          }
        }
      },
      '/soap/listEventsByStatus': {
        post: {
          summary: 'List events filtered by status (SOAP)',
          requestBody: {
            required: true,
            content: {
              'application/xml': {
                schema: {
                  type: 'string',
                  example:
`<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:mount="http://localhost:4001/">
  <soapenv:Header/>
  <soapenv:Body>
     <mount:listEventsByStatus>
        <status>completed</status>
     </mount:listEventsByStatus>
  </soapenv:Body>
</soapenv:Envelope>`
                }
              }
            }
          },
          responses: {
            200: {
              description: 'SOAP response with events',
              content: {
                'application/xml': { schema: { type: 'string' } }
              }
            }
          }
        }
      },
      '/soap/searchEventsByName': {
        post: {
          summary: 'Search events by route name (SOAP)',
          requestBody: {
            required: true,
            content: {
              'application/xml': {
                schema: {
                  type: 'string',
                  example:
`<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:mount="http://localhost:4001/">
  <soapenv:Header/>
  <soapenv:Body>
     <mount:searchEventsByName>
        <query>Shar Planina</query>
     </mount:searchEventsByName>
  </soapenv:Body>
</soapenv:Envelope>`
                }
              }
            }
          },
          responses: {
            200: {
              description: 'SOAP response with matching events',
              content: {
                'application/xml': { schema: { type: 'string' } }
              }
            }
          }
        }
      },
      '/soap/changeEventStatus': {
        post: {
          summary: 'Change the status of an event (SOAP)',
          requestBody: {
            required: true,
            content: {
              'application/xml': {
                schema: {
                  type: 'string',
                  example:
`<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:mount="http://localhost:4001/">
  <soapenv:Header/>
  <soapenv:Body>
     <mount:changeEventStatus>
        <id>1</id>
        <newStatus>completed</newStatus>
        <completedDate>2025-09-01</completedDate>
     </mount:changeEventStatus>
  </soapenv:Body>
</soapenv:Envelope>`
                }
              }
            }
          },
          responses: {
            200: {
              description: 'SOAP response with updated event',
              content: {
                'application/xml': { schema: { type: 'string' } }
              }
            }
          }
        }
      },
      '/soap/getEventStats': {
        post: {
          summary: 'Get event statistics (SOAP)',
          requestBody: {
            required: false,
            content: {
              'application/xml': {
                schema: {
                  type: 'string',
                  example:
`<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:mount="http://localhost:4001/">
  <soapenv:Header/>
  <soapenv:Body>
     <mount:getEventStats/>
  </soapenv:Body>
</soapenv:Envelope>`
                }
              }
            }
          },
          responses: {
            200: {
              description: 'SOAP response with stats',
              content: {
                'application/xml': { schema: { type: 'string' } }
              }
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js'] 
};


const swaggerDocs = swaggerJsDoc(swaggerOptions);

app.get('/openapi/v1.json', (req, res) => {
  res.json(swaggerDocs);
});


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.get('/', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);

startSoapServer();

app.listen(4000, () => console.log('[REST] Listening on 4000'));