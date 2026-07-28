// routes/messages.routes.js
const express = require('express')
const { db } = require('../config/firebase')
const asyncHandler = require('../utils/asyncHandler')

const router = express.Router()

// GET /api/messages — list all contact-form submissions, newest first
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const snapshot = await db.collection('contacts').orderBy('createdAt', 'desc').get()
    const messages = []
    snapshot.forEach((doc) => messages.push({ id: doc.id, ...doc.data() }))
    res.json(messages)
  })
)

// DELETE /api/messages/:id
router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    await db.collection('contacts').doc(req.params.id).delete()
    res.json({ message: 'Message deleted successfully' })
  })
)

module.exports = router
