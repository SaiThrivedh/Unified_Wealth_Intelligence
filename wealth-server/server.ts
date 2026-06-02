

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authenticate from './middleware/authMiddleware'
import authRoutes from './routes/authRoutes'
import equityRoutes from "./routes/equityRoutes";
import realestateRoutes from './routes/realestateRoutes';
import fundsRoutes from "./routes/fundsRoutes";
import ratelimiter from "./middleware/ratelimiter"



const app = express()
app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use(ratelimiter);


const port = 5000





app.use('/api/auth', authRoutes)

app.use('/api/equity',authenticate,equityRoutes)

app.use('/api/real-estate',authenticate,realestateRoutes)

app.use('/api/mutual-funds',authenticate,fundsRoutes)



app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})


