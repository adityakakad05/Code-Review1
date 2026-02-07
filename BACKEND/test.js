require('dotenv').config()
const aiService = require('./src/services/ai.service')

aiService("Say hello")
  .then(console.log)
  .catch(console.error)
