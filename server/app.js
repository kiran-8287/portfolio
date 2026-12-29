import express from 'express';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import chat from '../api/chat.js';
import health from '../api/health.js';
import tts from '../api/tts.js';

dotenv.config({ path: fileURLToPath(new URL('.env', import.meta.url)) });

const api = express();
api.use(express.json());
api.get('/health', health);
api.post('/chat', chat);
api.post('/tts', tts);

export default api;
