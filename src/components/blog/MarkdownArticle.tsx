import type { ReactNode } from 'react'

function inlineMarkdown(text: string, keyPrefix: string): ReactNode[] {
  const tokens = text.match(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|(?<!\*)\*[^*\n]+\*(?!\*)|(?<!_)_[^_\n]+_(?!_))/g) ?? []
  if (!tokens.length) return [text]

  const nodes: ReactNode[] = []
  let cursor = 0
  tokens.forEach((token, index) => {
    const start = text.indexOf(token, cursor)
    if (start > cursor) nodes.push(text.slice(cursor, start))
    const key = `${keyPrefix}-${index}`
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, href] = link
      if (/^(https?:\/\/|\/)/i.test(href) && !href.startsWith('//')) {
        nodes.push(<a href={href} key={key}>{label}</a>)
      } else {
        nodes.push(label)
      }
    } else if (token.startsWith('**') || token.startsWith('__')) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('`')) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>)
    } else {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>)
    }
    cursor = start + token.length
  })
  if (cursor < text.length) nodes.push(text.slice(cursor))
  return nodes
}

function tableCells(line: string) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
}

export function MarkdownArticle({ markdown, title, locale }: { markdown: string; title: string; locale: 'en' | 'ar' }) {
  const lines = markdown.replace(/\r/g, '').split('\n')
  const titleIndex = lines.findIndex((line) => /^#\s+/.test(line))
  if (titleIndex >= 0 && lines[titleIndex].replace(/^#\s+/, '').trim() === title.trim()) lines.splice(titleIndex, 1)

  const blocks: ReactNode[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) { i++; continue }

    const fence = line.match(/^```(.*)$/)
    if (fence) {
      const code: string[] = []
      i++
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++])
      if (i < lines.length) i++
      blocks.push(<pre key={`block-${i}`}><code>{code.join('\n')}</code></pre>)
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/)
    if (heading) {
      const level = Math.min(Math.max(heading[1].length, 2), 6)
      const Heading = `h${level}` as keyof JSX.IntrinsicElements
      blocks.push(<Heading key={`block-${i}`}>{inlineMarkdown(heading[2], `h-${i}`)}</Heading>)
      i++
      continue
    }

    if (line.startsWith('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      const headers = tableCells(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(tableCells(lines[i++]))
      blocks.push(
        <div className="article-table-wrap" key={`block-${i}`}>
          <table>
            <thead><tr>{headers.map((cell, index) => <th key={index}>{inlineMarkdown(cell, `th-${i}-${index}`)}</th>)}</tr></thead>
            <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{headers.map((_, colIndex) => <td key={colIndex}>{inlineMarkdown(row[colIndex] ?? '', `td-${i}-${rowIndex}-${colIndex}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      )
      continue
    }

    const listItem = line.match(/^([-*+] |\d+[.)] )(.*)$/)
    if (listItem) {
      const ordered = /^\d/.test(listItem[1])
      const items: string[] = []
      while (i < lines.length) {
        const item = lines[i].trim().match(/^([-*+] |\d+[.)] )(.*)$/)
        if (!item || /^\d/.test(item[1]) !== ordered) break
        items.push(item[2])
        i++
      }
      const List = ordered ? 'ol' : 'ul'
      blocks.push(<List key={`block-${i}`}>{items.map((item, index) => <li key={index}>{inlineMarkdown(item, `li-${i}-${index}`)}</li>)}</List>)
      continue
    }

    if (line.startsWith('>')) {
      const quote: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('>')) quote.push(lines[i++].trim().replace(/^>\s?/, ''))
      blocks.push(<blockquote key={`block-${i}`}><p>{inlineMarkdown(quote.join(' '), `quote-${i}`)}</p></blockquote>)
      continue
    }

    if (/^(---+|\*\*\*+)$/.test(line)) {
      blocks.push(<hr key={`block-${i}`} />)
      i++
      continue
    }

    const paragraph = [line]
    i++
    while (i < lines.length && lines[i].trim() &&
      !/^#{1,6}\s/.test(lines[i].trim()) &&
      !/^```/.test(lines[i].trim()) &&
      !/^([-*+] |\d+[.)] |\|)/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith('>')) {
      paragraph.push(lines[i++].trim())
    }
    blocks.push(<p key={`block-${i}`}>{inlineMarkdown(paragraph.join(' '), `p-${i}`)}</p>)
  }

  return <div className="article-markdown" lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>{blocks}</div>
}
