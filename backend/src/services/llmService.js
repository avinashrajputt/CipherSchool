const axios = require('axios');

class LLMService {
  constructor() {
    this.provider = process.env.LLM_PROVIDER || 'openai';
    this.openaiKey = process.env.OPENAI_API_KEY;
    this.geminiKey = process.env.GEMINI_API_KEY;
  }

  /**
   * Generate a hint for the user's SQL query attempt
   * @param {string} question - The assignment question
   * @param {string} userQuery - User's SQL query attempt
   * @param {Array} tableStructures - Information about tables
   */
  async generateHint(question, userQuery, tableStructures) {
    const prompt = this.buildHintPrompt(question, userQuery, tableStructures);

    try {
      if (this.provider === 'openai') {
        return await this.getOpenAIHint(prompt);
      } else if (this.provider === 'gemini') {
        return await this.getGeminiHint(prompt);
      }
      throw new Error('Invalid LLM provider');
    } catch (error) {
      console.error('LLM Service Error:', error);
      throw error;
    }
  }

  /**
   * Build a carefully crafted prompt that returns hints, not solutions
   */
  buildHintPrompt(question, userQuery, tableStructures) {
    const tableInfo = tableStructures.map(t => 
      `Table: ${t.tableName}\nColumns: ${t.columns.map(c => `${c.columnName} (${c.dataType})`).join(', ')}`
    ).join('\n\n');

    return `You are a SQL tutor helping a student learn SQL. Your role is to provide helpful hints WITHOUT giving the complete solution.

Assignment Question:
${question}

Available Tables:
${tableInfo}

Student's Query Attempt:
${userQuery || 'No query written yet'}

INSTRUCTIONS:
1. If the query is empty, suggest what SQL clause or operation they should start with
2. If the query has errors, point out the type of error (syntax, logic, etc.) without fixing it directly
3. If the query is close but incomplete, hint at what's missing (e.g., "Have you considered filtering the results?")
4. DO NOT provide the complete correct query
5. DO NOT write code for them - only guide their thinking
6. Keep the hint concise (2-3 sentences maximum)
7. Be encouraging and educational

Provide a hint:`;
  }

  /**
   * Get hint from OpenAI API
   */
  async getOpenAIHint(prompt) {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful SQL tutor who provides hints, not complete solutions.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 150,
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${this.openaiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content.trim();
  }

  /**
   * Get hint from Google Gemini API
   */
  async getGeminiHint(prompt) {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.geminiKey}`,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 150
        }
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.candidates[0].content.parts[0].text.trim();
  }
}

module.exports = new LLMService();
