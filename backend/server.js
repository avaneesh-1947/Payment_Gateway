import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
import paymentRoute from './route/payment.route.js';

app.use(express.json());

app.use('/api/payment', paymentRoute)


export default app;