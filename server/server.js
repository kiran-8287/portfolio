import cors from 'cors';
import express from 'express';
import api from './app.js';

const server = express();
server.use('/api', cors(), api);
const port = process.env.PORT || 5000;
server.listen(port, () => console.log(`Portfolio API listening on port ${port}`));
