import { appendFileSync } from 'fs'
import { join } from 'path'

const LOG_FILE = join(process.cwd(), 'notifications.log')

export function logNotification(type: string, data: Record<string, unknown>) {
  const entry = `[${new Date().toISOString()}] ${type}: ${JSON.stringify(data)}\n`
  try {
    appendFileSync(LOG_FILE, entry)
  } catch {
    // silently fail if write not possible
  }
}
