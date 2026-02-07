const aiService = require('../services/ai.service')

module.exports.getResponse = async (req, res) => {
  const prompt = req.body.prompt

  if (!prompt) {
    return res.status(400).send('prompt is required')
  }

  try {                                                   ///try and catch  function not important 
    const response = await aiService(prompt)
    res.send(response)
  } catch (error) {
    console.error("AI ERROR:", error)
    res.status(500).send(error.message)
  }
}
