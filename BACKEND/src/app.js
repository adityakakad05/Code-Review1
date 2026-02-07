const express = require('express')
const cors = require('cors')
const aiRoutes = require('./routes/ai.routes')

const app = express()

// ✅ CORS middleware (this is enough)
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}))

app.use(express.json())

app.get('/', (req, res) => {
  res.send('hello world aditya')
})

app.use('/ai', aiRoutes)

module.exports = app
