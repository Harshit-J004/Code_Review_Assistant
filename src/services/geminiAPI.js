const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export const analyzeCode = async (code, comments, empathyMode = true) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('API key not configured. Please check your environment variables.');
  }

  const prompt = empathyMode 
    ? generateEmpathyPrompt(code, comments)
    : generateStandardPrompt(code, comments);

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    })
  });

  const data = await response.json();
  
  if (data.error) {
    throw new Error(data.error.message || 'API request failed');
  }

  return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No review generated';
};

const generateEmpathyPrompt = (code, comments) => {
  return `You are an exceptionally skilled and empathetic senior software engineer with 15+ years of experience mentoring developers.

CODE UNDER REVIEW:
\`\`\`
${code}
\`\`\`

REVIEW COMMENTS TO TRANSFORM:
${comments.map((c, i) => `${i + 1}. ${c}`).join('\n')}

For EACH comment, provide:

**Comment ${comments.length > 1 ? 'X' : ''}:** "[original comment]"

**Positive Rephrasing:** [Encouraging version that acknowledges effort]

**The Why:** [Educational explanation of the principle - why this matters]

**Suggested Improvement:**
\`\`\`
[Show better code approach]
\`\`\`

**Learn More:** [Suggest 1-2 relevant resources like PEP 8, Python docs]

---

End with an **Overall Summary** that motivates and encourages continued learning.`;
};

const generateStandardPrompt = (code, comments) => {
  return `Analyze this code and provide detailed technical review based on these comments:

CODE:
\`\`\`
${code}
\`\`\`

REVIEW POINTS:
${comments.map((c, i) => `${i + 1}. ${c}`).join('\n')}

For each point, provide:
1. Technical analysis
2. Impact on code quality
3. Specific code improvements
4. Best practices references

Be thorough and technical.`;
};
