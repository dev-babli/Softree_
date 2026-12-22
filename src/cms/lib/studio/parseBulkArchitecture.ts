export type ArchitectureNodeInput = {
  _key: string
  title: string
  subtitle?: string
}

export type ParsedArchitectureData = {
  inputs?: ArchitectureNodeInput[]
  hubTitle?: string
  hubSteps?: string[]
  outputs?: ArchitectureNodeInput[]
}

function makeKey(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

function parseNodeLine(raw: string, prefix: string): ArchitectureNodeInput | null {
  const cleaned = raw.replace(/^[-•*\d.)]+\s*/, '').trim()
  if (!cleaned) return null

  // Match "Title | Subtitle" or "Title: Subtitle" or "Title — Subtitle"
  const sepMatch = cleaned.match(/^([^|:\n—]{2,60}?)\s*(?:\||:|—|\s+-\s+)\s*(.+)$/)
  if (sepMatch) {
    return {
      _key: makeKey(prefix),
      title: sepMatch[1].trim(),
      subtitle: sepMatch[2].trim(),
    }
  }

  // Match "Title (Subtitle)"
  const parenMatch = cleaned.match(/^(.{2,55}?)\s*\(([^)]{2,60})\)\s*$/)
  if (parenMatch) {
    return {
      _key: makeKey(prefix),
      title: parenMatch[1].trim(),
      subtitle: parenMatch[2].trim(),
    }
  }

  return {
    _key: makeKey(prefix),
    title: cleaned,
  }
}

export function parseBulkArchitectureText(rawText: string): ParsedArchitectureData {
  const lines = rawText
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  const inputs: ArchitectureNodeInput[] = []
  const hubSteps: string[] = []
  const outputs: ArchitectureNodeInput[] = []
  let hubTitle: string | undefined

  let mode: 'inputs' | 'hubSteps' | 'outputs' | null = null

  for (const line of lines) {
    // Detect section headers or inline labeled lines
    const inputHeader = line.match(/^(?:left\s*)?inputs?(?:\s*nodes?)?\s*[:\-]?\s*(.*)$/i)
    const hubTitleMatch = line.match(/^(?:center\s*)?hub(?:\s*title)?\s*[:\-]\s*(.+)$/i)
    const stepsHeader = line.match(/^(?:center\s*)?(?:hub\s*)?steps?\s*[:\-]?\s*(.*)$/i)
    const outputHeader = line.match(/^(?:right\s*)?outputs?(?:\s*nodes?)?\s*[:\-]?\s*(.*)$/i)

    if (inputHeader && /^(?:left\s*)?inputs?(?:\s*nodes?)?(?:\s*[:\-]|$)/i.test(line)) {
      mode = 'inputs'
      const inline = inputHeader[1]?.trim()
      if (inline) {
        const parts = inline.includes('|') && !inline.includes(',')
          ? [inline]
          : inline.split(',').map((s) => s.trim()).filter(Boolean)
        for (const p of parts) {
          const node = parseNodeLine(p, 'in')
          if (node && inputs.length < 3) inputs.push(node)
        }
      }
      continue
    }

    if (hubTitleMatch) {
      hubTitle = hubTitleMatch[1].trim()
      mode = 'hubSteps'
      continue
    }

    if (stepsHeader && /^(?:center\s*)?(?:hub\s*)?steps?(?:\s*[:\-]|$)/i.test(line)) {
      mode = 'hubSteps'
      const inline = stepsHeader[1]?.trim()
      if (inline) {
        for (const part of inline.split(',').map((s) => s.replace(/^[-•*\d.)]+\s*/, '').trim()).filter(Boolean)) {
          if (hubSteps.length < 5) hubSteps.push(part)
        }
      }
      continue
    }

    if (outputHeader && /^(?:right\s*)?outputs?(?:\s*nodes?)?(?:\s*[:\-]|$)/i.test(line)) {
      mode = 'outputs'
      const inline = outputHeader[1]?.trim()
      if (inline) {
        const parts = inline.includes('|') && !inline.includes(',')
          ? [inline]
          : inline.split(',').map((s) => s.trim()).filter(Boolean)
        for (const p of parts) {
          const node = parseNodeLine(p, 'out')
          if (node && outputs.length < 3) outputs.push(node)
        }
      }
      continue
    }

    if (mode === 'inputs') {
      const node = parseNodeLine(line, 'in')
      if (node && inputs.length < 3) inputs.push(node)
    } else if (mode === 'outputs') {
      const node = parseNodeLine(line, 'out')
      if (node && outputs.length < 3) outputs.push(node)
    } else if (mode === 'hubSteps') {
      const cleaned = line.replace(/^[-•*\d.)]+\s*/, '').trim()
      if (cleaned && hubSteps.length < 5) hubSteps.push(cleaned)
    }
  }

  return {
    ...(inputs.length > 0 ? { inputs } : {}),
    ...(hubTitle ? { hubTitle } : {}),
    ...(hubSteps.length > 0 ? { hubSteps } : {}),
    ...(outputs.length > 0 ? { outputs } : {}),
  }
}

export const SAMPLE_BULK_ARCHITECTURE = `Inputs:
Core Enterprise Systems | Web / APIs / Source Data
Requirements & Workflows | Business Rules & Security

Hub: Power Platform Automation Engine
Steps:
Mobile Barcode Scanning
Dataverse Central Sync
Automated Transfer Validation
Real-Time Inventory Tracking

Outputs:
Power Apps UI | Field Mobile Interface
Power Automate | Approval & Journal Sync
Dynamics 365 F&O | Live ERP Governance`
