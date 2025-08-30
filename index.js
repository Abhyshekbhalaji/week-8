import express from 'express';
import authRouter from './routes/auth.js';
import dotenv from 'dotenv';
import adminRouter from'./routes/admin.js';
import userRouter from './routes/user.js';
dotenv.config();
const app = express();
app.use(express.json());

app.use('/',authRouter);
app.use('/admin',adminRouter)
app.use('/users',userRouter);


app.listen(3000, ()=>{
    console.log('listening to the port 3000')
})