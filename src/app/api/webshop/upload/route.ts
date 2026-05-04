import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import crypto from 'crypto'

// Designs are saved under public/designs (served by Next.js as /designs/<filename>).
// Filename uses crypto.randomUUID + sanitized original ext to prevent collisions
// and path traversal. Files persist on disk so admin can review/print orders.
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'designs')

const MAX_BYTES = 10 * 1024 * 1024 // 10MB
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const EXT_BY_TYPE: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('image') as File | null

    if (!file) {
      return NextResponse.json({ error: 'Geen afbeelding geüpload' }, { status: 400 })
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Bestand te groot (max 10MB)' }, { status: 400 })
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'Ongeldig bestandstype. Gebruik JPG, PNG of WebP.' },
        { status: 400 }
      )
    }

    if (!existsSync(UPLOAD_DIR)) {
      await mkdir(UPLOAD_DIR, { recursive: true })
    }

    const ext = EXT_BY_TYPE[file.type] || '.bin'
    const filename = `${crypto.randomUUID()}${ext}`
    const buffer = Buffer.from(await file.arrayBuffer())
    await writeFile(path.join(UPLOAD_DIR, filename), buffer)

    const imageUrl = `/designs/${filename}`

    return NextResponse.json({
      success: true,
      imageUrl,
      filename,
      size: file.size,
    })
  } catch (err) {
    console.error('Upload error:', err)
    return NextResponse.json({ error: 'Upload mislukt' }, { status: 500 })
  }
}
