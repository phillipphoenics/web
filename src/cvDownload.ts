import { cvSections } from './content/cv.ts'
import { profile } from './content/profile.ts'
import type { Language } from './content/languages.ts'

function pdfText(text: string) {
  const latin = text.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...')
  return [...latin].map((letter) => {
    const code = letter.charCodeAt(0)
    return (code > 255 ? 63 : code).toString(16).padStart(2, '0')
  }).join('')
}

function wrap(text: string, width: number) {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if (line && line.length + word.length + 1 > width) {
      lines.push(line)
      line = word
    } else {
      line += (line ? ' ' : '') + word
    }
  }
  if (line) lines.push(line)
  return lines
}

export function cvPdf(language: Language) {
  const pages: string[] = []
  let stream = ''
  let y = 783

  function line(text: string, size: number, bold: boolean, spacing: number) {
    if (y < 55) {
      pages.push(stream)
      stream = ''
      y = 783
    }
    const font = bold ? 'F2' : 'F1'
    stream += `BT /${font} ${size} Tf 52 ${y} Td <${pdfText(text)}> Tj ET\n`
    y -= spacing
  }

  line(profile.name, 26, true, 28)
  line(profile.headline[language], 12, false, 32)
  for (const section of cvSections(language)) {
    if (y < 95) {
      pages.push(stream)
      stream = ''
      y = 783
    }
    line(section.title, 14, true, 19)
    for (const paragraph of section.body) {
      for (const row of wrap(paragraph, 80)) line(row, 11, false, 15)
      y -= 3
    }
    y -= 10
  }
  if (stream) pages.push(stream)

  const pageIds = pages.map((_, index) => 6 + index * 2)
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    ...pages.flatMap((page, index) => [
      `<< /Length ${page.length} >>\nstream\n${page}endstream`,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${pageIds[index] - 1} 0 R >>`,
    ]),
  ]

  let pdf = '%PDF-1.4\n'
  const offsets = [0]
  for (const [index, object] of objects.entries()) {
    offsets.push(pdf.length)
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
  }
  const xref = pdf.length
  pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`
  pdf += offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')
  return pdf + `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
}

export function downloadCV(language: Language) {
  const url = URL.createObjectURL(new Blob([cvPdf(language)], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `Phillip-Spancken-CV-${language}.pdf`
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
