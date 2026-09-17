// Simple stateless chat endpoint — no auth, no DB. The client holds the
// conversation history and resends it each turn; this function just adds
// the system prompt (built from identity.md/rules.md/examples.md) and
// forwards to Groq.
const fs = require('fs')
const path = require('path')

let _systemPrompt = null
function getSystemPrompt() {
  if (_systemPrompt) return _systemPrompt
  const read = (f) => fs.readFileSync(path.join(process.cwd(), f), 'utf8')
  _systemPrompt = [
    'You are Coach Vera, a parenting boundary coach. Stay fully in character. Never break character to mention you are an AI, a model, or a chatbot.',
    read('identity.md'),
    read('rules.md'),
    'Here are examples of your coaching style (for tone/approach reference only — do not repeat these verbatim):',
    read('examples.md').slice(0, 6000)
  ].join('\n\n')
  return _systemPrompt
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { messages } = req.body || {}
  if (!Array.isArray(messages) || !messages.length) {
    return res.status(400).json({ error: 'messages is required' })
  }

  const trimmed = messages.slice(-20).map((m) => ({
    role: m.role === 'coach' ? 'assistant' : 'user',
    content: String(m.content || '').slice(0, 4000)
  }))

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        max_tokens: 1024,
        messages: [{ role: 'system', content: getSystemPrompt() }, ...trimmed]
      })
    })
    if (!groqRes.ok) throw new Error(`Groq API error: ${groqRes.status}`)
    const data = await groqRes.json()
    const reply = data.choices?.[0]?.message?.content
    if (!reply) throw new Error('Unexpected response from AI')
    res.json({ reply })
  } catch (err) {
    res.status(500).json({ error: 'Coach Vera is unavailable right now. Please try again.' })
  }
}
