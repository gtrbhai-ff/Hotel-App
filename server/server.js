import express from "express"
import "dotenv/config"
import cors from "cors"
import connectDB from "./config/dbs.js"
import { clerkMiddleware } from '@clerk/express'
import clerkwebhooks from "./controllers/clerkWebHooks.js"

connectDB()

const app = express()
app.use(cors())  // cors enables to connect to backend to frontend

// middleware
app.use(express.json())
app.use(clerkMiddleware())


// api to listen to clerk webhooks
app.get("/api/clerk", clerkwebhooks)


app.get("/", (req, res) => {
    res.send("Homeee")
})


const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log("serveris running");
})