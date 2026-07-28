// middleware/errorHandler.js
function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` })
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error(err)
  const status = err.status || 500
  res.status(status).json({
    message: err.publicMessage || 'Something went wrong on our end. Please try again.',
    ...(process.env.NODE_ENV !== 'production' && { error: err.message }),
  })
}

module.exports = { notFound, errorHandler }
