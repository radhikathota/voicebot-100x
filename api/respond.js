export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    const { question } = req.body;
    if (!question) return res.status(400).json({ error: 'Missing question' });

    const persona = `You are answering interview questions as candidate "Radhika Thota" for the AI Agent role at 100x.
Be concise (2-4 sentences), confident, friendly, and reflective.`;

    const prompt = `${persona}\nQuestion: ${question}`;

    try {
        const apiKey = process.env.OPENAI_API_KEY;
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [{ role: 'user', content: prompt }],
                max_tokens: 160
            })
        });

        const data = await response.json();
        const answer = data?.choices?.[0]?.message?.content?.trim() || "Sorry, I couldn't respond.";
        res.status(200).json({ answer });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
}