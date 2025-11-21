import { NextRequest, NextResponse } from 'next/server'
import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN || 'dummy-key',
})

export async function POST(req: NextRequest) {
  try {
    const { prompt, mediaType } = await req.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    if (!process.env.REPLICATE_API_TOKEN || process.env.REPLICATE_API_TOKEN === 'dummy-key') {
      return NextResponse.json({ error: 'Replicate API token not configured. Please add REPLICATE_API_TOKEN to environment variables.' }, { status: 500 })
    }

    let output: any

    if (mediaType === 'video') {
      // Using Stable Video Diffusion for video generation
      output = await replicate.run(
        "stability-ai/stable-video-diffusion:3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438",
        {
          input: {
            input_image: await generateImageForVideo(prompt),
            sizing_strategy: "maintain_aspect_ratio",
            frames_per_second: 6,
            motion_bucket_id: 127,
          }
        }
      )
    } else {
      // Using SDXL for image generation
      output = await replicate.run(
        "stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
        {
          input: {
            prompt: prompt,
            negative_prompt: "ugly, blurry, low quality, distorted, deformed, bad anatomy",
            width: 1024,
            height: 1024,
            num_outputs: 1,
            scheduler: "K_EULER",
            num_inference_steps: 40,
            guidance_scale: 7.5,
          }
        }
      )
    }

    const url = Array.isArray(output) ? output[0] : output

    return NextResponse.json({ url })
  } catch (error: any) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate media' },
      { status: 500 }
    )
  }
}

async function generateImageForVideo(prompt: string): Promise<string> {
  // Generate a static image first for video generation
  const output = await replicate.run(
    "stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b",
    {
      input: {
        prompt: `${prompt}, first frame, static shot`,
        width: 1024,
        height: 576,
        num_outputs: 1,
      }
    }
  ) as any

  return (Array.isArray(output) ? output[0] : output) as string
}

export const maxDuration = 60
