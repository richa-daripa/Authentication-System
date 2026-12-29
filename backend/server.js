import express from 'express'
import cors from 'cors'
import 'dotenv/config';
import cookieParser from 'cookie-parser'
import { connectToMongoDB } from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true   //to send the cookies in reponse
}));
app.use(express.json());

connectToMongoDB();

app.get('/', (req, res) => {
    res.send("Authentication API is running")
})

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/user', userRouter);

app.listen(PORT, () => {
    console.log(`Server running at : http://localhost:${PORT}`)
})