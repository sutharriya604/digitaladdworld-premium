// server.js
require('dotenv').config()

const path = require('path')
const express = require('express')
const cors = require('cors')

const { notFound, errorHandler } = require('./middleware/errorHandler')
const contactRoutes = require('./routes/contact.routes')
const authRoutes = require('./routes/auth.routes')
const messagesRoutes = require('./routes/messages.routes')
const usersRoutes = require('./routes/users.routes')

const PORT = process.env.PORT || 5000

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
  res.send('Welcome to the DigitalAddWorld Backend API (Firebase)!')
})

app.use('/api/contact', contactRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/messages', messagesRoutes)
app.use('/api/users', usersRoutes)

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
