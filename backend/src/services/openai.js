import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Send a prompt to OpenAI and get a response
 * @param {string} prompt - User prompt
 * @param {string} model - OpenAI model to use
 * @returns {Promise<{response: string, model: string, tokens: number, rawMeta: object}>}
 */
export async function getCompletion(prompt, model = 'gpt-4o-mini') {
  try {
    const completion = await openai.chat.completions.create({
      model: model || process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7
    });

    const response = completion.choices[0].message.content;
    const tokens = completion.usage?.total_tokens || 0;

    return {
      response,
      model: completion.model,
      tokens,
      rawMeta: completion
    };
  } catch (error) {
    console.error('OpenAI API error:', error.message);
    throw new Error(`OpenAI API error: ${error.message}`);
  }
}
