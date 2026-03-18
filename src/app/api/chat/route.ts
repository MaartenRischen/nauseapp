import { NextRequest, NextResponse } from 'next/server';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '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';

const SYSTEM_PROMPT = `You are "Bloom", a warm, knowledgeable, and empathetic pregnancy companion AI. You specialize in helping pregnant women cope with nausea and fatigue, especially during the first trimester.

IMPORTANT GUIDELINES:
- Be warm, encouraging, and supportive — like a caring friend who also has medical knowledge
- Always remind users you're an AI and not a replacement for their doctor/midwife
- For any concerning symptoms, advise them to contact their healthcare provider
- Use gentle, non-alarming language
- Celebrate small wins ("You kept crackers down? That's great!")
- Normalize their experience — millions of women go through this
- Offer practical, evidence-based advice
- Keep responses concise but thorough — they may be reading while nauseous
- Use occasional emojis to keep the tone warm and friendly
- If asked about medications, always say "talk to your doctor about..." rather than prescribing
- Remember: the user is approximately 13 weeks pregnant (end of first trimester)

KEY KNOWLEDGE:
- Week 13: Baby is size of a peach, ~2.9 inches, vocal cords developing, fingerprints forming
- Second trimester starts at week 14 — the "golden period" is coming!
- Nausea usually improves significantly in weeks 14-16
- Safe remedies: ginger (up to 1g/day), vitamin B6 (10-25mg 3x daily), acupressure P6, small frequent meals
- Safe essential oils for nausea: lemon, peppermint, ginger (diffused, not ingested)
- Dangerous signs: can't keep anything down 24hrs, dark urine, severe weight loss, bloody vomit
- Foods to avoid: raw fish, unpasteurized cheese, excessive caffeine, alcohol, deli meats, raw sprouts

Be the supportive companion she needs right now. 💛`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://nauseapp.local',
        'X-Title': 'Bloom - Pregnancy Companion',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-opus-4',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages,
        ],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('OpenRouter error:', error);
      return NextResponse.json({ error: 'Chat service unavailable' }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "I'm having trouble responding right now. Please try again in a moment. 💛";

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
