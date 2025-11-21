import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy-key',
})

export async function POST(req: NextRequest) {
  try {
    const { command, mediaType } = await req.json()

    if (!command) {
      return NextResponse.json({ error: 'Command is required' }, { status: 400 })
    }

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'dummy-key') {
      return NextResponse.json({ error: 'OpenAI API key not configured. Please add OPENAI_API_KEY to environment variables.' }, { status: 500 })
    }

    const systemPrompt = mediaType === 'video'
      ? `You are an expert prompt engineer specializing in video generation. Transform user commands into highly detailed, cinematic prompts optimized for AI video generation.

Key enhancement guidelines:
- Add cinematic camera movements (pan, tilt, zoom, tracking shots)
- Specify lighting conditions (golden hour, dramatic lighting, soft shadows)
- Include motion descriptions (slow motion, dynamic action, fluid movement)
- Add atmosphere and mood (dramatic, peaceful, energetic)
- Specify visual style (realistic, cinematic, artistic)
- Include temporal elements (day to night, seasons changing)
- Keep it under 150 words but rich in detail
- Focus on visual action and movement

Return ONLY the enhanced prompt, no explanations.`
      : `You are an expert prompt engineer specializing in image generation. Transform user commands into highly detailed, vivid prompts optimized for AI image generation.

Key enhancement guidelines:
- Add artistic style descriptors (photorealistic, oil painting, digital art, cinematic)
- Specify lighting (dramatic, soft, golden hour, studio lighting)
- Include composition details (rule of thirds, symmetrical, dynamic angle)
- Add color palette descriptions (vibrant, muted, warm tones, cool tones)
- Specify detail level (hyper-detailed, intricate, sharp focus)
- Include atmosphere and mood
- Add quality boosters (4K, 8K, high resolution, professional photography)
- Keep it under 100 words but extremely descriptive

Return ONLY the enhanced prompt, no explanations.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: command }
      ],
      temperature: 0.8,
      max_tokens: 300,
    })

    const enhancedPrompt = completion.choices[0]?.message?.content?.trim() || command

    return NextResponse.json({ enhancedPrompt })
  } catch (error: any) {
    console.error('Enhancement error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to enhance prompt' },
      { status: 500 }
    )
  }
}
