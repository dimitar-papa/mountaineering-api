import dotenv from 'dotenv'; dotenv.config(); export const PORT=4000; export const SOAP_PORT=4001; export const JWT_SECRET=process.env.JWT_SECRET||'dev'; export const DATA_DIR='./data';
