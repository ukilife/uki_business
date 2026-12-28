import { jsPDF } from 'jspdf'
import logo from '@/assets/uki-logo.png'
import { BLOCKS, COLOURS, CREDIT, STATUSES } from '@/content/bmc'
import type { CanvasNote, NoteStatus } from '@/types'
import type { Block, Report } from './types'

type RGB = [number, number, number]
const NAVY: RGB = [10, 37, 64]
const ORANGE: RGB = [247, 147, 30]
const ORANGE_DARK: RGB = [163, 79, 6]
const GREY: RGB = [70, 85, 106]
const LINE: RGB = [223, 229, 236]
const PALE: RGB = [239, 242, 246]
const BLUE: RGB = [59, 107, 153]
const WHITE: RGB = [255, 255, 255]
const GOOD: RGB = [23, 112, 63]
const BAD: RGB = [179, 38, 30]
const OUTER: RGB = [255, 246, 234]
const INNER: RGB = [240, 244, 249]

const PAGE = { w: 210, h: 297, left: 18, right: 192, top: 20, bottom: 276 }
const WIDTH = PAGE.right - PAGE.left
const PT = 0.3528 // one point in millimetres
const LEADING = 1.42

interface Style { size: number; bold?: boolean; color?: RGB }
/** `raster` lines are drawn as images because the PDF's built-in font has no glyphs for them. */
interface Line { text: string; raster: boolean }

/** Characters covered by the built-in PDF font. Tamil, Sinhala, emoji and others fall outside. */
const BUILT_IN = /^[\x20-\x7E\xA0-\xFF‘’“”–—•…€™]*$/
const RASTER_FONT = "'Noto Sans Tamil', 'Nirmala UI', 'Latha', 'Tamil Sangam MN', 'Noto Sans Sinhala', 'Segoe UI', 'Segoe UI Emoji', sans-serif"
const RASTER_SCALE = 12 // pixels per millimetre, about 300 dpi

const graphemes = (s: string): string[] =>
  typeof Intl !== 'undefined' && 'Segmenter' in Intl ? [...new Intl.Segmenter().segment(s)].map((x) => x.segment) : [...s]

class Writer {
  readonly doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true })
  y = PAGE.top
  private section = 0
  private readonly landscape = new Set<number>()
  private readonly ctx = document.createElement('canvas').getContext('2d')!

  // ---------- Text ----------

  private use({ size, bold, color = NAVY }: Style) {
    this.doc.setFont('helvetica', bold ? 'bold' : 'normal')
    this.doc.setFontSize(size)
    this.doc.setTextColor(...color)
  }

  private canvasFont = ({ size, bold }: Style) => `${bold ? 'bold ' : ''}${size * PT * RASTER_SCALE}px ${RASTER_FONT}`

  private measure(text: string, style: Style, raster: boolean) {
    if (!raster) return this.doc.getTextWidth(text)
    this.ctx.font = this.canvasFont(style)
    return this.ctx.measureText(text).width / RASTER_SCALE
  }

  /** Wraps to `width` mm, keeping line breaks and splitting words that are too long to fit. */
  wrap(raw: string, width: number, style: Style): Line[] {
    this.use(style)
    const lines: Line[] = []
    for (const para of raw.replace(/\r/g, '').replace(/\t/g, '  ').normalize('NFC').split('\n')) {
      const raster = !BUILT_IN.test(para)
      let line = ''
      const push = () => { lines.push({ text: line, raster }); line = '' }
      for (const word of para.split(/ +/)) {
        const joined = line ? `${line} ${word}` : word
        if (this.measure(joined, style, raster) <= width) { line = joined; continue }
        if (line) push()
        if (this.measure(word, style, raster) <= width) { line = word; continue }
        for (const g of graphemes(word)) {
          if (line && this.measure(line + g, style, raster) > width) push()
          line += g
        }
      }
      push()
    }
    return lines
  }

  private drawLine(line: Line, x: number, top: number, style: Style) {
    const h = this.lineHeight(style)
    if (!line.text) return
    if (!line.raster) {
      this.use(style)
      this.doc.text(line.text, x, top + h * 0.72)
      return
    }
    const w = this.measure(line.text, style, true) + 0.6
    const c = document.createElement('canvas')
    c.width = Math.ceil(w * RASTER_SCALE)
    c.height = Math.ceil(h * RASTER_SCALE)
    const ctx = c.getContext('2d')!
    ctx.font = this.canvasFont(style)
    ctx.fillStyle = `rgb(${(style.color ?? NAVY).join(',')})`
    ctx.fillText(line.text, 0, c.height * 0.72)
    this.doc.addImage(c.toDataURL('image/png'), 'PNG', x, top, w, h, undefined, 'FAST')
  }

  private lineHeight = (s: Style) => s.size * PT * LEADING

  // ---------- Page flow ----------

  newPage() {
    this.doc.addPage('a4', 'portrait')
    this.y = PAGE.top
  }

  /** Starts a new page unless `h` mm still fit on this one. */
  room(h: number) {
    if (this.y + h > PAGE.bottom) this.newPage()
  }

  text(raw: string, style: Style, { x = PAGE.left, width = WIDTH, after = 2 } = {}) {
    const h = this.lineHeight(style)
    for (const line of this.wrap(raw, width, style)) {
      this.room(h)
      this.drawLine(line, x, this.y, style)
      this.y += h
    }
    this.y += after
  }

  // ---------- Blocks ----------

  cover(r: Report) {
    const { doc } = this
    doc.addImage(logo, 'PNG', PAGE.left, 14, 36, 20.9)
    const solid = r.kind === 'real'
    const label: Style = { size: 8.5, bold: true, color: solid ? WHITE : ORANGE_DARK }
    this.use(label)
    const w = doc.getTextWidth(r.label) + 8
    doc.setDrawColor(...(solid ? NAVY : ORANGE_DARK)).setLineWidth(0.4)
    if (!solid) doc.setLineDashPattern([1.2, 1], 0)
    else doc.setFillColor(...NAVY)
    doc.rect(PAGE.right - w, 20, w, 8, solid ? 'FD' : 'S')
    doc.setLineDashPattern([], 0)
    doc.text(r.label, PAGE.right - w + 4, 25.1)
    this.y = 44
    this.text(r.title, { size: 23, bold: true }, { after: 1 })
    this.text(r.subtitle, { size: 14, color: ORANGE_DARK }, { after: 1 })
    this.text(r.meta, { size: 10, color: GREY }, { after: 4 })
    doc.setFillColor(...ORANGE).rect(PAGE.left, this.y, WIDTH, 1.2, 'F')
    this.y += 7
  }

  block(b: Block) {
    const { doc } = this
    const body: Style = { size: 10 }
    switch (b.t) {
      case 'section': {
        this.y += this.y > PAGE.top ? 4 : 0
        this.room(26)
        this.section++
        this.text(`${this.section}. ${b.title}`, { size: 14, bold: true }, { after: 0.6 })
        doc.setDrawColor(...LINE).setLineWidth(0.3).line(PAGE.left, this.y, PAGE.right, this.y)
        this.y += 3
        break
      }
      case 'sub':
        this.y += 1.5
        this.room(14)
        this.text(b.text, { size: 10.5, bold: true, color: ORANGE_DARK }, { after: 0.8 })
        break
      case 'p':
        this.text(b.text, body)
        break
      case 'list':
        b.items.forEach((item, i) => {
          this.room(this.lineHeight(body))
          this.drawLine({ text: b.ordered ? `${i + 1}.` : '•', raster: false }, PAGE.left + 1, this.y, { ...body, color: ORANGE_DARK })
          this.text(item, body, { x: PAGE.left + 7, width: WIDTH - 7, after: 1 })
        })
        this.y += 1
        break
      case 'kv':
        this.table({ head: null, widths: [26, 74], rows: b.rows })
        break
      case 'table':
        this.table(b)
        break
      case 'callout': {
        const style: Style = { size: 9.5, color: NAVY }
        const lines = this.wrap(b.text, WIDTH - 12, style)
        const h = this.lineHeight(style)
        const height = lines.length * h + 6
        this.room(height + 3)
        doc.setFillColor(...PALE).rect(PAGE.left, this.y, WIDTH, height, 'F')
        doc.setFillColor(...ORANGE).rect(PAGE.left, this.y, 1.6, height, 'F')
        lines.forEach((l, i) => this.drawLine(l, PAGE.left + 6, this.y + 3 + i * h, style))
        this.y += height + 3
        break
      }
      case 'canvas':
        this.canvas(b.title, b.notes)
        break
      case 'qa': {
        this.room(22)
        this.text(b.label, { size: 8.5, color: ORANGE_DARK }, { after: 0 })
        this.text(b.question, { size: 10, bold: true }, { after: 0.8 })
        this.text(b.answer, body, { x: PAGE.left + 4, width: WIDTH - 4, after: b.notes ? 0.8 : 3 })
        if (b.notes) this.text(`Follow-up notes: ${b.notes}`, { size: 9.5, color: GREY }, { x: PAGE.left + 4, width: WIDTH - 4, after: 3 })
        break
      }
      case 'stats': {
        const gap = 3
        const w = b.items.length === 1 ? 70 : (WIDTH - gap * (b.items.length - 1)) / b.items.length
        const small: Style = { size: 8, color: GREY }
        const labels = b.items.map((i) => this.wrap(i.label, w - 6, small))
        const height = 14 + Math.max(...labels.map((l) => l.length)) * this.lineHeight(small)
        this.room(height + 4)
        b.items.forEach((item, i) => {
          const x = PAGE.left + i * (w + gap)
          doc.setFillColor(...PALE).rect(x, this.y, w, height, 'F')
          this.drawLine({ text: item.value, raster: false }, x + 3, this.y + 2.5, { size: 15, bold: true })
          labels[i].forEach((l, n) => this.drawLine(l, x + 3, this.y + 11 + n * this.lineHeight(small), small))
        })
        this.y += height + 4
        break
      }
      case 'bars': {
        const style: Style = { size: 9 }
        const labelW = 52
        const rows = b.data.map((d) => ({ ...d, lines: this.wrap(d.label, labelW - 3, style) }))
        const rowH = (n: number) => Math.max(6, n * this.lineHeight(style) + 1.4)
        const total = rows.reduce((a, r) => a + rowH(r.lines.length), 9)
        this.room(Math.min(total, 90))
        this.text(b.title, { size: 10, bold: true }, { after: 1.2 })
        const max = Math.max(1, ...b.data.map((d) => d.value))
        for (const r of rows) {
          const h = rowH(r.lines.length)
          this.room(h)
          r.lines.forEach((l, n) => this.drawLine(l, PAGE.left, this.y + 0.7 + n * this.lineHeight(style), style))
          const x = PAGE.left + labelW
          const w = (r.value / max) * (WIDTH - labelW - 14)
          doc.setDrawColor(...GREY).setLineWidth(0.2).line(x, this.y, x, this.y + h)
          if (r.value) doc.setFillColor(...BLUE).rect(x, this.y + h / 2 - 2, w, 4, 'F')
          this.drawLine({ text: String(r.value), raster: false }, x + w + 2, this.y + h / 2 - this.lineHeight(style) / 2, { ...style, bold: true })
          this.y += h
        }
        this.y += 5
        break
      }
    }
  }

  private statusMark(status: NoteStatus, x: number, y: number, r: number) {
    const { doc } = this
    doc.setLineWidth(0.25)
    if (status === 'supported') doc.setFillColor(...GOOD).circle(x, y, r, 'F')
    else if (status === 'challenged') doc.setFillColor(...BAD).triangle(x, y - r, x - r, y + r, x + r, y + r, 'F')
    else if (status === 'needs') doc.setDrawColor(...NAVY).rect(x - r, y - r, r * 2, r * 2, 'S')
    else doc.setDrawColor(...NAVY).circle(x, y, r, 'S')
  }

  /** One landscape page. Text shrinks to fit; notes that still do not fit are listed in full afterwards. */
  private canvas(title: string, notes: CanvasNote[]) {
    const { doc } = this
    doc.addPage('a4', 'landscape')
    this.landscape.add(doc.getNumberOfPages())
    const box = { x: 10, y: 21, w: 277, rows: [62, 62, 40], gap: 2 }
    const heading: Style = { size: 15, bold: true }
    this.drawLine(this.wrap(title, 215, heading)[0], box.x, 9, heading)
    doc.addImage(logo, 'PNG', 267, 5.5, 20, 11.6)
    const col = (box.w + box.gap) / 10

    for (const b of BLOCKS) {
      const [row, column, rs, cs] = b.area.split('/').map((s) => Number(s.replace('span', '')))
      const x = box.x + (column - 1) * col
      const y = box.y + box.rows.slice(0, row - 1).reduce((a, h) => a + h + box.gap, 0)
      const w = cs * col - box.gap
      const h = box.rows.slice(row - 1, row - 1 + rs).reduce((a, v) => a + v + box.gap, -box.gap)
      doc.setFillColor(...(b.part === 'outer' ? OUTER : INNER)).setDrawColor(...(b.part === 'outer' ? ORANGE : BLUE)).setLineWidth(0.3).rect(x, y, w, h, 'FD')
      this.drawLine({ text: `${b.n}. ${b.name}`, raster: false }, x + 2.5, y + 1.6, { size: 9, bold: true })

      const own = notes.filter((n) => n.block === b.id)
      const top = y + 8
      const space = h - 10
      const lay = (size: number) => own.map((n) => {
        const lines = this.wrap(n.text, w - 10, { size })
        return { n, lines, h: lines.length * this.lineHeight({ size }) + 1.6 }
      })
      const total = (l: { h: number }[]) => l.reduce((a, r) => a + r.h + 1.2, 0)
      let size = 9
      let laid = lay(size)
      while (size > 6 && total(laid) > space) laid = lay((size -= 0.5))
      const style: Style = { size }
      let at = top
      let drawn = 0
      const more = total(laid) > space ? 4 : 0
      for (const r of laid) {
        if (at + r.h > top + space - more) break
        doc.setFillColor(...COLOURS.find((c) => c.id === r.n.colour)!.rgb).rect(x + 2, at, w - 4, r.h, 'F')
        this.statusMark(r.n.status, x + 4.4, at + 0.8 + this.lineHeight(style) / 2, 0.9)
        r.lines.forEach((l, i) => this.drawLine(l, x + 7, at + 0.8 + i * this.lineHeight(style), style))
        at += r.h + 1.2
        drawn++
      }
      if (drawn < own.length) this.drawLine({ text: `${own.length - drawn} more on the next page`, raster: false }, x + 2.5, y + h - 4.4, { size: 7, color: GREY })
    }

    let x = box.x + 1
    for (const s of STATUSES) {
      this.statusMark(s.id, x, 193.2, 0.9)
      const style: Style = { size: 7.5, color: GREY }
      this.drawLine({ text: s.name, raster: false }, x + 2, 191.3, style)
      this.use(style)
      x += doc.getTextWidth(s.name) + 9
    }
    this.use({ size: 6.5, color: GREY })
    doc.text(CREDIT, box.x + box.w, 194, { align: 'right' })
    // Whatever follows starts on a fresh portrait page.
    this.y = PAGE.h
  }

  /** Table whose rows may be taller than a page: long cells continue on the next one. */
  private table({ head, widths, rows }: { head: string[] | null; widths: number[]; rows: string[][] }) {
    const { doc } = this
    const sum = widths.reduce((a, b) => a + b, 0)
    const w = widths.map((x) => (x / sum) * WIDTH)
    const xs = w.map((_, i) => PAGE.left + w.slice(0, i).reduce((a, b) => a + b, 0))
    const pad = 1.8
    const size = head && head.length > 4 ? 8.5 : 9.5
    const cell: Style = { size }
    const lh = this.lineHeight(cell)

    const header = () => {
      if (!head) return
      const style: Style = { size: 8.5, bold: true, color: WHITE }
      const cells = head.map((t, i) => this.wrap(t, w[i] - pad * 2, style))
      const h = Math.max(...cells.map((c) => c.length)) * this.lineHeight(style) + pad * 2
      doc.setFillColor(...NAVY).rect(PAGE.left, this.y, WIDTH, h, 'F')
      cells.forEach((c, i) => c.forEach((l, n) => this.drawLine(l, xs[i] + pad, this.y + pad + n * this.lineHeight(style), style)))
      this.y += h
    }

    this.room(head ? 28 : 12)
    header()
    for (const row of rows) {
      const styles = row.map((_, i): Style => (!head && i === 0 ? { ...cell, color: GREY } : cell))
      const cells = row.map((t, i) => this.wrap(t, w[i] - pad * 2, styles[i]))
      const total = Math.max(...cells.map((c) => c.length))
      for (let done = 0; done < total; ) {
        const fits = Math.floor((PAGE.bottom - this.y - pad * 2) / lh)
        // Keep short rows whole; only split rows that are genuinely long.
        if (fits < total - done && (total <= 14 || fits < 4)) {
          this.newPage()
          header()
          if (total <= 14) { done = 0 } else continue
        }
        const n = Math.min(total - done, Math.max(1, Math.floor((PAGE.bottom - this.y - pad * 2) / lh)))
        cells.forEach((c, i) => c.slice(done, done + n).forEach((l, k) => this.drawLine(l, xs[i] + pad, this.y + pad + k * lh, styles[i])))
        this.y += n * lh + pad * 2
        doc.setDrawColor(...LINE).setLineWidth(0.3).line(PAGE.left, this.y, PAGE.right, this.y)
        done += n
      }
    }
    this.y += 4
  }

  footers(r: Report) {
    const pages = this.doc.getNumberOfPages()
    for (let p = 1; p <= pages; p++) {
      this.doc.setPage(p)
      const wide = this.landscape.has(p)
      const [left, right, y] = wide ? [10, 287, 198] : [PAGE.left, PAGE.right, 283]
      this.doc.setDrawColor(...LINE).setLineWidth(0.3).line(left, y, right, y)
      this.use({ size: 8, color: GREY })
      this.doc.text(`Uki Technology School. ${r.title}. ${r.footer}`, left, y + 5)
      this.doc.text(`Page ${p} of ${pages}`, right, y + 5, { align: 'right' })
    }
  }
}

export const buildPdf = (r: Report): jsPDF => {
  const w = new Writer()
  w.doc.setProperties({ title: `${r.title}: ${r.subtitle}`, subject: r.label, creator: 'Uki Technology School' })
  w.cover(r)
  r.blocks.forEach((b) => w.block(b))
  w.footers(r)
  return w.doc
}

export const downloadReport = (r: Report) => void buildPdf(r).save(r.filename)
