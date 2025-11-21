# AI Media Generator - Setup Instructions

## Live Application
🚀 **Your app is live at:** https://agentic-f2d4ed87.vercel.app

## What This App Does

This is a powerful AI-powered media generation application that:

1. **Takes your command** - You describe what you want to create
2. **Enhances it with AI** - Uses GPT-4 to transform your idea into a highly detailed, optimized prompt with artistic details, lighting, composition, and style descriptors
3. **Generates the media** - Creates stunning images or videos using state-of-the-art AI models
4. **Downloads instantly** - One-click download of your generated content

### Key Features:
- 🖼️ **Image Generation** - High-quality 1024x1024 images using Stable Diffusion XL
- 🎥 **Video Generation** - Dynamic videos using Stable Video Diffusion
- 🧠 **Smart Enhancement** - Automatic prompt optimization for best results
- ⚡ **Fast & Beautiful UI** - Modern, responsive interface with real-time status updates
- 💾 **Easy Downloads** - Direct download to your device

## Environment Variables Required

To use this app, you need to configure the following API keys in Vercel:

### 1. OpenAI API Key (for prompt enhancement)
```bash
OPENAI_API_KEY=sk-...your-key-here...
```
Get your key from: https://platform.openai.com/api-keys

### 2. Replicate API Token (for image/video generation)
```bash
REPLICATE_API_TOKEN=r8_...your-token-here...
```
Get your token from: https://replicate.com/account/api-tokens

## How to Add Environment Variables to Vercel

1. Go to your Vercel dashboard: https://vercel.com/arcada-agentic-models/agentic-f2d4ed87/settings/environment-variables

2. Add each environment variable:
   - Click "Add New"
   - Enter the key name (e.g., `OPENAI_API_KEY`)
   - Enter the value
   - Select all environments (Production, Preview, Development)
   - Click "Save"

3. After adding variables, redeploy:
   ```bash
   vercel redeploy --prod --token $VERCEL_TOKEN
   ```

## Local Development

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your API keys:
   ```
   OPENAI_API_KEY=your_openai_key_here
   REPLICATE_API_TOKEN=your_replicate_token_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 in your browser

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Styling:** Tailwind CSS
- **AI Models:**
  - OpenAI GPT-4 (prompt enhancement)
  - Stable Diffusion XL (image generation)
  - Stable Video Diffusion (video generation)
- **Deployment:** Vercel

## How to Use the App

1. Choose between **Image** or **Video** generation
2. Enter a description of what you want to create (e.g., "a cat riding a skateboard in space")
3. Click the generate button
4. Watch as the AI enhances your prompt with artistic details
5. Wait for the generation to complete (images: ~30s, videos: ~2-3 min)
6. Download your creation!

## Example Prompts

### For Images:
- "A futuristic city at sunset"
- "Portrait of a wizard with glowing eyes"
- "Underwater coral reef with exotic fish"
- "Steampunk robot in a Victorian workshop"

### For Videos:
- "Waves crashing on a beach"
- "Northern lights dancing in the sky"
- "Time-lapse of flowers blooming"
- "Clouds moving over mountains"

## Cost Considerations

- **OpenAI GPT-4:** ~$0.01-0.03 per prompt enhancement
- **Replicate SDXL (images):** ~$0.01-0.02 per image
- **Replicate Video:** ~$0.10-0.30 per video

Monitor your usage on the respective platforms.

## Support

For issues or questions:
- Check the Vercel deployment logs
- Verify API keys are correctly configured
- Ensure you have credits on OpenAI and Replicate accounts

## License

MIT
