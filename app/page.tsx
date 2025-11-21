'use client'

import { useState } from 'react'
import axios from 'axios'

type MediaType = 'image' | 'video'
type GenerationStatus = 'idle' | 'enhancing' | 'generating' | 'complete' | 'error'

export default function Home() {
  const [command, setCommand] = useState('')
  const [mediaType, setMediaType] = useState<MediaType>('image')
  const [status, setStatus] = useState<GenerationStatus>('idle')
  const [enhancedPrompt, setEnhancedPrompt] = useState('')
  const [mediaUrl, setMediaUrl] = useState('')
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!command.trim()) {
      setError('Please enter a command')
      return
    }

    setStatus('enhancing')
    setError('')
    setEnhancedPrompt('')
    setMediaUrl('')

    try {
      // Step 1: Enhance the prompt
      const enhanceResponse = await axios.post('/api/enhance', {
        command,
        mediaType,
      })

      const enhanced = enhanceResponse.data.enhancedPrompt
      setEnhancedPrompt(enhanced)

      // Step 2: Generate media
      setStatus('generating')
      const generateResponse = await axios.post('/api/generate', {
        prompt: enhanced,
        mediaType,
      })

      setMediaUrl(generateResponse.data.url)
      setStatus('complete')
    } catch (err: any) {
      setError(err.response?.data?.error || 'An error occurred')
      setStatus('error')
    }
  }

  const handleDownload = async () => {
    if (!mediaUrl) return

    try {
      const response = await fetch(mediaUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `ai-media-${Date.now()}.${mediaType === 'video' ? 'mp4' : 'png'}`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      setError('Failed to download media')
    }
  }

  const isLoading = status === 'enhancing' || status === 'generating'

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 gradient-text">
            AI Media Generator
          </h1>
          <p className="text-xl text-gray-300">
            Transform your ideas into stunning visuals with AI-powered enhancement
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20">
          {/* Media Type Selector */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setMediaType('image')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                mediaType === 'image'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              🖼️ Image
            </button>
            <button
              onClick={() => setMediaType('video')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                mediaType === 'video'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              🎥 Video
            </button>
          </div>

          {/* Command Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Describe what you want to create
            </label>
            <textarea
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="E.g., 'A cat riding a skateboard in space' or 'Sunset over mountains with birds flying'"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              rows={4}
              disabled={isLoading}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full py-4 px-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {status === 'enhancing' ? 'Enhancing your idea...' : 'Generating media...'}
              </span>
            ) : (
              `✨ Generate ${mediaType === 'video' ? 'Video' : 'Image'}`
            )}
          </button>

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200">
              ⚠️ {error}
            </div>
          )}

          {/* Enhanced Prompt */}
          {enhancedPrompt && (
            <div className="mt-6 p-4 bg-blue-500/20 border border-blue-500/50 rounded-xl">
              <h3 className="text-sm font-semibold text-blue-200 mb-2">🚀 AI-Enhanced Prompt:</h3>
              <p className="text-gray-200 text-sm">{enhancedPrompt}</p>
            </div>
          )}

          {/* Generated Media */}
          {mediaUrl && status === 'complete' && (
            <div className="mt-6">
              <div className="bg-black/30 rounded-xl p-4 mb-4">
                {mediaType === 'image' ? (
                  <img
                    src={mediaUrl}
                    alt="Generated"
                    className="w-full rounded-lg"
                  />
                ) : (
                  <video
                    src={mediaUrl}
                    controls
                    autoPlay
                    loop
                    className="w-full rounded-lg"
                  />
                )}
              </div>
              <button
                onClick={handleDownload}
                className="w-full py-3 px-6 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all shadow-lg"
              >
                ⬇️ Download {mediaType === 'video' ? 'Video' : 'Image'}
              </button>
            </div>
          )}
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-4xl mb-3">🧠</div>
            <h3 className="text-xl font-bold text-white mb-2">AI Enhancement</h3>
            <p className="text-gray-300 text-sm">
              Your prompts are automatically enhanced with artistic details and optimal parameters
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-xl font-bold text-white mb-2">Fast Generation</h3>
            <p className="text-gray-300 text-sm">
              Powered by cutting-edge AI models for quick and high-quality results
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="text-4xl mb-3">💾</div>
            <h3 className="text-xl font-bold text-white mb-2">Easy Download</h3>
            <p className="text-gray-300 text-sm">
              One-click download of your generated content in optimal formats
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-400 text-sm">
          <p>Powered by OpenAI & Replicate AI • Built with Next.js</p>
        </div>
      </div>
    </main>
  )
}
