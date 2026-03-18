import { NextRequest, NextResponse } from 'next/server';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';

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

Be the supportive companion she needs right now.`;

// Offline fallback responses keyed by keywords
const fallbackResponses: Record<string, string> = {
  'nauseous|nausea|sick|throwing up|vomit': `I'm sorry you're feeling nauseous right now. Here are some things to try right away:

1. **Breathe slowly** — inhale 4 counts through your nose, exhale 6 counts through your mouth
2. **Press P6 point** — 3 finger-widths below your inner wrist crease, between the tendons. Press firmly for 2-3 min
3. **Sniff a lemon** — cut one open or use lemon essential oil on a tissue
4. **Sip cold water** — tiny sips, not gulps
5. **Try a cracker** — even 1-2 plain crackers can help settle your stomach

The good news: at 13 weeks, you're right at the point where nausea typically starts to ease. The second trimester "golden period" is just around the corner! Hang in there.

(I'm an AI — for persistent symptoms, please talk to your doctor.)`,

  'eat|food|hungry|appetite': `When nothing sounds good, these are usually the most tolerable options:

**Safe bets when you can't eat:**
- Plain crackers or dry toast (keep some by your bed!)
- Cold foods like yogurt, fruit, or a cold sandwich (less smell = less nausea)
- Bananas — easy to digest and replace potassium
- Ice chips or popsicles if even water is hard
- A handful of nuts for protein

**Key strategies:**
- Eat before you get hungry — an empty stomach makes nausea worse
- Graze every 1.5-2 hours instead of 3 big meals
- Cold foods have less aroma than hot ones
- Pair protein with carbs (crackers + cheese, toast + peanut butter)

It's totally okay if all you can manage is crackers and ginger ale today. You're still nourishing your baby.`,

  'tired|fatigue|exhausted|energy|sleep': `First-trimester fatigue is absolutely brutal — and it's completely normal. Your body is doing the equivalent of running a marathon while building an entire human. Here's what can help:

**Quick energy boosts:**
- Splash cold water on your face and wrists
- Step outside for 5-10 min of natural light
- A protein + carb snack (apple with peanut butter, cheese and crackers)
- A 20-minute power nap (set an alarm — longer can make you groggier)

**Longer-term:**
- Make sure you're getting enough iron (leafy greens, red meat, beans)
- Stay hydrated — dehydration = more fatigue
- Gentle movement like a 10-15 min walk can actually boost energy
- Go to bed earlier without guilt — rest IS productive right now

The amazing news: most women get a significant energy boost once they enter the second trimester (week 14+). You're almost there!`,

  'baby|week 13|develop': `At week 13, your baby is doing incredible things! Here's what's happening:

**Size:** About 2.9 inches long — the size of a peach! 🍑

**This week:**
- Unique fingerprints are forming — no one else in history will ever have the same ones
- Vocal cords are developing (they'll use those plenty after birth! 😄)
- Baby can make a fist and may put their thumb in their mouth
- Intestines are moving from the umbilical cord into the abdomen
- The placenta is fully taking over hormone production — which is why nausea starts to ease!

**Fun fact:** Your baby's head is about 1/3 of their body size right now (it'll be 1/4 at birth).

You're at a huge milestone — the end of the first trimester! Miscarriage risk has dropped significantly, and the "golden period" of pregnancy is just beginning.`,

  'better|improve|when|how long': `Great question — and I have encouraging news! 🌟

For most women, nausea follows this pattern:
- **Peaks** around weeks 8-10
- **Starts improving** around weeks 12-14 (that's right where you are!)
- **Significantly better** by weeks 14-16
- **Gone for most women** by week 20

You're at 13 weeks — which means you're right at the turning point! The placenta is taking over hormone production, which is the main reason nausea starts to fade.

The second trimester (weeks 14-27) is often called the **"golden period"** because:
- Energy returns
- Nausea fades
- Mood improves
- Appetite comes back
- You start to really enjoy being pregnant

Hang in there — better days are very likely just around the corner!`,

  'encourage|support|hard|difficult|struggling': `I see you, and I want you to know: what you're going through is genuinely hard, and you are handling it with more strength than you realize.

Growing a human being is the most extraordinary thing your body will ever do. Every uncomfortable moment, every wave of nausea, every exhausting day — it's all your body working overtime to create something amazing.

A few reminders:
- You don't have to be productive right now. Being pregnant IS the work.
- It's okay to eat whatever stays down, even if it's just crackers.
- Asking for help isn't weakness — it's wisdom.
- Millions of women have felt exactly what you're feeling right now. You're not alone.
- This chapter has an end, and something beautiful is waiting on the other side.

Your baby already knows your voice. Your heartbeat is their favorite sound. You are already a wonderful mother. 💛`,
};

function getFallbackResponse(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  for (const [keywords, response] of Object.entries(fallbackResponses)) {
    if (keywords.split('|').some(kw => msg.includes(kw))) {
      return response;
    }
  }
  // Default fallback
  return `Thank you for reaching out! I'm Bloom, your pregnancy companion. 💛

At 13 weeks, you're at such an exciting milestone — right at the gateway to the second trimester! Here are the most common things I can help with:

**Feeling nauseous?** Try the SOS tab for step-by-step relief, or ask me about specific remedies like ginger, acupressure, or dietary changes.

**Exhausted?** Totally normal — your body is building a whole human! I can suggest energy-boosting foods and rest strategies.

**Worried about something?** I can share evidence-based information, though always check with your doctor for medical concerns.

**Need encouragement?** I'm here for that too. You're doing an amazing job.

What would be most helpful for you right now?

(Note: I'm currently in offline mode with pre-written responses. The AI chat will be fully active once the API connection is restored.)`;
}

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();
    const lastUserMessage = messages.filter((m: { role: string }) => m.role === 'user').pop()?.content || '';

    // Try OpenRouter first
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'HTTP-Referer': 'https://nauseapp.vercel.app',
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

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) {
          return NextResponse.json({ content });
        }
      }
    } catch {
      // API failed, fall through to offline mode
    }

    // Fallback to offline responses
    const fallback = getFallbackResponse(lastUserMessage);
    return NextResponse.json({ content: fallback });

  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({
      content: "I'm having a brief technical moment, but I'm still here for you! Try the Remedies or SOS tab for immediate help, or ask me again in a moment. 💛"
    });
  }
}
