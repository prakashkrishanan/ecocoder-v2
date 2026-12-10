// Groq API client for AI-powered code optimization

const GROK_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROK_MODEL = 'llama-3.3-70b-versatile';

export interface GrokEnhancement {
    improvedCode: string;
    summary: string;
}

export async function enhanceWithGrok(
    code: string,
    language: string
): Promise<GrokEnhancement | null> {
    const apiKey = import.meta.env.VITE_GROQ_API_KEY || import.meta.env.VITE_GROK_API_KEY;
    console.log('[Grok] apiKey provided to client:', apiKey ? apiKey.substring(0, 5) + '***' : 'undefined');
    if (!apiKey) throw new Error('Missing VITE_GROQ_API_KEY');

    const langLabel = language === 'universal' ? 'code' : language;

    try {
        const response = await fetch(GROK_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: GROK_MODEL,
                temperature: 0.1,
                messages: [
                    {
                        role: 'system',
                        content:
                            `You are an expert ${langLabel} code optimizer focused on eco-efficiency and performance. ` +
                            'Return ONLY a raw JSON object with exactly two string fields.\n' +
                            'IMPORTANT: escape all newlines as \\n and all tabs as \\t inside the JSON strings.\n' +
                            'Format: { "improvedCode": "<escaped code>", "summary": "<one sentence>" }\n' +
                            'No markdown, no backticks, no explanation outside the JSON.',
                    },
                    {
                        role: 'user',
                        content: `Optimize this ${langLabel} code:\n\n${code}`,
                    },
                ],
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`[Grok] API error ${response.status}: ${response.statusText} - ${errText}`);
        }

        const data = await response.json();
        const content: string = data?.choices?.[0]?.message?.content ?? '';
        if (!content) {
            throw new Error(`[Grok] No content in response: ${JSON.stringify(data)}`);
        }

        // Strip markdown fences if present
        const cleaned = content.replace(/```json|```/g, '').trim();

        // Extract JSON object boundaries
        const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error(`[Grok] No JSON object found in response`);

        // Sanitize raw control characters that break JSON.parse
        const sanitized = jsonMatch[0]
            .replace(/\r\n/g, '\\n')
            .replace(/\r/g, '\\n')
            .replace(/\n/g, '\\n')
            .replace(/\t/g, '\\t');

        let parsed: { improvedCode?: string; summary?: string };
        try {
            parsed = JSON.parse(sanitized);
        } catch (e) {
            // Last resort: pull out improvedCode with regex
            const codeMatch = content.match(/"improvedCode"\s*:\s*"([\s\S]*?)"\s*[,}]/);
            if (codeMatch) {
                parsed = {
                    improvedCode: codeMatch[1],
                    summary: 'AI-enhanced optimization applied',
                };
            } else {
                throw new Error(`[Grok] JSON parse failed — could not extract code`);
            }
        }

        if (!parsed.improvedCode) {
            throw new Error(`[Grok] Missing improvedCode field`);
        }

        // Unescape the code string
        const finalCode = parsed.improvedCode
            .replace(/\\n/g, '\n')
            .replace(/\\t/g, '\t')
            .trim();

        return {
            improvedCode: finalCode,
            summary: parsed.summary ?? 'AI-enhanced optimization applied',
        };
    } catch (err: any) {
        throw new Error(`Grok API Error: ${err.message}`);
    }
}