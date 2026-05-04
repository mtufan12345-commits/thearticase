'use client'

import { useState, useRef, useCallback } from 'react'

const UPLOAD_PIN = 'arti2026'

interface UploadResult {
  path: string
  size: number
  name: string
}

const categories = [
  { value: 'klant-foto', label: 'Tevreden klant — Foto', icon: '😊📷', accept: 'image/*' },
  { value: 'klant-video', label: 'Tevreden klant — Video', icon: '😊🎬', accept: 'video/*' },
  { value: 'resultaat-foto', label: 'Resultaat — Foto', icon: '✨📷', accept: 'image/*' },
  { value: 'resultaat-video', label: 'Resultaat — Video', icon: '✨🎬', accept: 'video/*' },
]

export default function UploadPage() {
  const [authenticated, setAuthenticated] = useState(false)
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')
  const [results, setResults] = useState<UploadResult[]>([])
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [current, setCurrent] = useState(0)
  const [total, setTotal] = useState(0)
  const [selected, setSelected] = useState('klant-foto')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const uploadFiles = useCallback(async (files: File[]) => {
    if (!files.length) return
    setUploading(true)
    setError('')
    setCurrent(0)
    setTotal(files.length)

    const uploaded: UploadResult[] = []

    for (let i = 0; i < files.length; i++) {
      setCurrent(i + 1)
      const file = files[i]

      const form = new FormData()
      form.append('file', file)
      form.append('name', selected)

      try {
        const res = await fetch('/api/upload', { method: 'POST', body: form })
        if (!res.ok) {
          const data = await res.json()
          throw new Error(data.error || `Mislukt: ${file.name}`)
        }
        const data = await res.json()
        uploaded.push({ path: data.path, size: data.size, name: file.name })
      } catch (err) {
        setError(`${err instanceof Error ? err.message : 'Fout'} — ${uploaded.length}/${files.length} gelukt`)
        break
      }
    }

    setResults(prev => [...prev, ...uploaded])
    setUploading(false)
    setCurrent(0)
    setTotal(0)
  }, [selected])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const files = Array.from(e.dataTransfer.files)
    if (files.length) uploadFiles(files)
  }, [uploadFiles])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length) uploadFiles(files)
    e.target.value = ''
  }

  const pct = total > 0 ? Math.round((current / total) * 100) : 0

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-sm w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h1 className="text-xl font-bold mb-2">Upload Toegang</h1>
          <p className="text-gray-500 text-sm mb-6">Voer de PIN in om door te gaan</p>
          <form onSubmit={(e) => {
            e.preventDefault()
            if (pin === UPLOAD_PIN) {
              setAuthenticated(true)
              setPinError('')
            } else {
              setPinError('Onjuiste PIN')
            }
          }}>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="PIN"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-center text-lg tracking-widest focus:border-purple-500 focus:outline-none"
              autoFocus
            />
            {pinError && <p className="text-red-500 text-sm mt-2">{pinError}</p>}
            <button
              type="submit"
              className="w-full mt-4 bg-purple-600 text-white font-semibold py-3 rounded-xl hover:bg-purple-700 transition-colors"
            >
              Toegang
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold text-center mb-2">Bulk Upload</h1>
        <p className="text-gray-500 text-center mb-8">Kies categorie, sleep bestanden of klik om te selecteren</p>

        {/* Category selector */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {categories.map(cat => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelected(cat.value)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                selected === cat.value
                  ? 'border-purple-600 bg-purple-50 shadow-md scale-[1.02]'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <span className="text-2xl block mb-1">{cat.icon}</span>
              <span className={`text-sm font-medium ${selected === cat.value ? 'text-purple-700' : 'text-gray-700'}`}>
                {cat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Drop zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          className={`relative rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition-all ${
            dragging
              ? 'border-purple-500 bg-purple-50 scale-[1.02]'
              : uploading
                ? 'border-gray-300 bg-gray-100 cursor-wait'
                : 'border-gray-300 bg-white hover:border-purple-400 hover:bg-purple-50/50'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />

          {uploading ? (
            <div>
              <div className="text-4xl mb-3">⏳</div>
              <p className="text-purple-700 font-semibold text-lg">{current} / {total}</p>
              <div className="w-full bg-gray-200 rounded-full h-3 mt-3 overflow-hidden">
                <div
                  className="bg-purple-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-gray-500 text-sm mt-2">{pct}% — even geduld...</p>
            </div>
          ) : (
            <div>
              <div className="text-5xl mb-3">{dragging ? '📥' : '📁'}</div>
              <p className="text-gray-700 font-semibold text-lg">
                {dragging ? 'Laat los om te uploaden' : 'Sleep bestanden hierheen'}
              </p>
              <p className="text-gray-400 text-sm mt-1">of klik om te selecteren — tot 200MB per bestand</p>
            </div>
          )}
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">{error}</div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-lg">Geüpload ({results.length})</h2>
              <button
                onClick={() => setResults([])}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                Wis lijst
              </button>
            </div>
            <div className="space-y-1.5 max-h-80 overflow-y-auto">
              {results.map((r, i) => (
                <div key={i} className="bg-gray-50 px-3 py-2 rounded-lg text-sm flex justify-between items-center">
                  <div className="truncate mr-2">
                    <span className="text-gray-400 text-xs mr-2">#{i + 1}</span>
                    <code className="text-xs">{r.path}</code>
                  </div>
                  <span className="text-gray-400 text-xs whitespace-nowrap">
                    {r.size > 1024 * 1024
                      ? `${(r.size / 1024 / 1024).toFixed(1)}MB`
                      : `${(r.size / 1024).toFixed(0)}KB`
                    }
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
