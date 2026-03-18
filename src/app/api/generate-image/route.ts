import { NextRequest, NextResponse } from 'next/server';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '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';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': 'https://nauseapp.local',
        'X-Title': 'Bloom - Pregnancy Companion',
      },
      body: JSON.stringify({
        model: 'google/gemini-3.1-flash-image-preview',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Image generation error:', error);
      return NextResponse.json({ error: 'Image generation failed' }, { status: 500 });
    }

    const data = await response.json();

    // Extract image from response - Gemini returns inline_data in parts
    const parts = data.choices?.[0]?.message?.content;

    // Check if there's image data in the response
    if (data.choices?.[0]?.message?.parts) {
      for (const part of data.choices[0].message.parts) {
        if (part.inline_data) {
          return NextResponse.json({
            image: `data:${part.inline_data.mime_type};base64,${part.inline_data.data}`
          });
        }
      }
    }

    // OpenRouter may return the image differently
    return NextResponse.json({ content: parts, raw: data });
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
