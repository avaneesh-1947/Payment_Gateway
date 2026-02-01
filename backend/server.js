import express from 'express';
import cors from 'cors';
import paymentRoute from './route/payment.route.js';

const app = express();
app.use(cors());


app.use(express.json());

app.use('/api/payment', paymentRoute)


export default app;