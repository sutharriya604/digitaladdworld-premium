// middleware/validate.js
const { validationResult } = require('express-validator')

// Runs after an array of express-validator checks; short-circuits with a
// 400 if any of them failed, otherwise calls next().
function validate(req, res, next) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array()[0].msg,
      errors: errors.array(),
    })
  }
  next()
}

module.exports = validate
