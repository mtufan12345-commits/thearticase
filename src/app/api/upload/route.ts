import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir, readdir } from 'fs/promises'
import path from 'path'

const categoryDirs: Record<string, string> = {
  'klant-foto': 'klanten/fotos',
  'klant-video': 'klanten/videos',
  'resultaat-foto': 'resultaten/fotos',
  'resultaat-video': 'resultaten/videos',
  // Legacy mappings
  'hero': 'hero',
  'model-v': 'machines',
  'model-p': 'machines',
  'video': 'videos',
}

async function getNextNumber(dir: string): Promise<number> {
  try {
    const files = await readdir(dir)
    const nums = files.map(f => parseInt(f.match(/^(\d+)/)?.[1] || '0')).filter(n => n > 0)
    return nums.length > 0 ? Math.max(...nums) + 1 : 1
  } catch {
    return 1
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const category = formData.get('name') as string

    if (!file) {
      return NextResponse.json({ error: 'Geen bestand geüpload' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const ext = path.extname(file.name) || '.bin'

    const subDir = categoryDirs[category]
    let filePath: string

    if (subDir) {
      const fullDir = path.join(process.cwd(), 'public', 'images', subDir)
      await mkdir(fullDir, { recursive: true })
      const num = await getNextNumber(fullDir)
      filePath = `${subDir}/${num}${ext}`
    } else {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
      filePath = `uploads/${safeName}`
    }

    const fullPath = path.join(process.cwd(), 'public', 'images', filePath)
    const dir = path.dirname(fullPath)
    await mkdir(dir, { recursive: true })
    await writeFile(fullPath, buffer)

    return NextResponse.json({
      success: true,
      path: `/images/${filePath}`,
      size: buffer.length,
    })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ error: 'Upload mislukt' }, { status: 500 })
  }
}
