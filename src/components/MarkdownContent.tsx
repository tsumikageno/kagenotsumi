import { useState, type ReactNode } from 'react'

type InlineToken = {
  type: 'text' | 'code' | 'strong' | 'em' | 'strike' | 'link'
  value: string
  href?: string
}

export function tokenizeInline(source: string): InlineToken[] {
  const tokens: InlineToken[] = []
  const pattern = /(\x60([^\x60]+)\x60)|(\*\*|__)(.+?)\3|(~{2})(.+?)\5|(\*|_)([^*_\n]+?)\7|(\[([^\]]+)\]\(([^\s)]+)(?:\s+["'][^"']*["'])?\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(source)) !== null) {
    if (match.index > lastIndex) tokens.push({ type: 'text', value: source.slice(lastIndex, match.index) })
    if (match[1]) tokens.push({ type: 'code', value: match[2] })
    else if (match[3]) tokens.push({ type: 'strong', value: match[4] })
    else if (match[5]) tokens.push({ type: 'strike', value: match[6] })
    else if (match[7]) tokens.push({ type: 'em', value: match[8] })
    else if (match[9]) tokens.push({ type: 'link', value: match[10], href: match[11] })
    lastIndex = pattern.lastIndex
  }

  if (lastIndex < source.length) tokens.push({ type: 'text', value: source.slice(lastIndex) })
  return tokens
}

export function safeHref(value: string): string | null {
  try {
    const url = new URL(value, window.location.origin)
    return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? value : null
  } catch {
    return null
  }
}

function InlineMarkdown({ source }: { source: string }) {
  return (
    <>
      {tokenizeInline(source).map((token, index) => {
        const key = `${token.type}-${index}`
        if (token.type === 'code') return <code key={key} className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-pink">{token.value}</code>
        if (token.type === 'strong') return <strong key={key} className="font-semibold text-text"><InlineMarkdown source={token.value} /></strong>
        if (token.type === 'em') return <em key={key}><InlineMarkdown source={token.value} /></em>
        if (token.type === 'strike') return <del key={key}><InlineMarkdown source={token.value} /></del>
        if (token.type === 'link') {
          const href = safeHref(token.href || '')
          return href
            ? <a key={key} href={href} target="_blank" rel="noreferrer" className="text-pink underline decoration-pink/40 underline-offset-4 transition hover:decoration-pink"><InlineMarkdown source={token.value} /></a>
            : <span key={key}>{token.value}</span>
        }
        return <span key={key}>{token.value}</span>
      })}
    </>
  )
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }

    window.setTimeout(() => setCopyStatus('idle'), 1800)
  }

  const buttonLabel = copyStatus === 'copied' ? 'Copied!' : copyStatus === 'error' ? 'Copy failed' : 'Copy'

  return (
    <div className="overflow-hidden rounded border border-line bg-black/70">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-white/[0.03] px-4 py-2">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">{language || 'Code'}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${language || 'code'} block`}
          className="rounded px-2 py-1 text-xs font-medium text-muted transition hover:bg-white/10 hover:text-pink focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink"
        >
          {buttonLabel}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-6 text-pink/90"><code>{code}</code></pre>
    </div>
  )
}

function isTableDivider(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line)
}

function cells(line: string): string[] {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
}

function renderBlocks(source: string): ReactNode[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) { index += 1; continue }

    const fence = line.match(/^\s*(`{3,}|~{3,})(.*)$/)
    if (fence) {
      const marker = fence[1][0]
      const codeLines: string[] = []
      index += 1
      while (index < lines.length && !new RegExp(`^\\s*${marker}{3,}\\s*$`).test(lines[index])) {
        codeLines.push(lines[index])
        index += 1
      }
      if (index < lines.length) index += 1
      const language = fence[2].trim().split(/\s+/)[0] || ''
      blocks.push(<CodeBlock key={`code-${blocks.length}`} code={codeLines.join('\n')} language={language} />)
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.+?)\s*#*$/)
    if (heading) {
      const level = heading[1].length
      const className = level <= 2 ? 'font-display text-2xl text-text sm:text-3xl' : 'font-display text-xl text-text sm:text-2xl'
      const content = <InlineMarkdown source={heading[2]} />
      const key = `heading-${blocks.length}`
      if (level === 1) blocks.push(<h1 key={key} className={className}>{content}</h1>)
      else if (level === 2) blocks.push(<h2 key={key} className={className}>{content}</h2>)
      else if (level === 3) blocks.push(<h3 key={key} className={className}>{content}</h3>)
      else if (level === 4) blocks.push(<h4 key={key} className={className}>{content}</h4>)
      else if (level === 5) blocks.push(<h5 key={key} className={className}>{content}</h5>)
      else blocks.push(<h6 key={key} className={className}>{content}</h6>)
      index += 1
      continue
    }

    if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(line)) {
      blocks.push(<hr key={`hr-${blocks.length}`} className="border-line" />)
      index += 1
      continue
    }

    if (line.includes('|') && index + 1 < lines.length && isTableDivider(lines[index + 1])) {
      const headers = cells(line)
      index += 2
      const rows: string[][] = []
      while (index < lines.length && lines[index].includes('|') && lines[index].trim()) {
        rows.push(cells(lines[index]))
        index += 1
      }
      blocks.push(
        <div key={`table-${blocks.length}`} className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead><tr>{headers.map((cell, i) => <th key={i} className="border-b border-line px-3 py-2 font-semibold text-text"><InlineMarkdown source={cell} /></th>)}</tr></thead>
            <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{headers.map((_, cellIndex) => <td key={cellIndex} className="border-b border-line/60 px-3 py-2 text-muted"><InlineMarkdown source={row[cellIndex] || ''} /></td>)}</tr>)}</tbody>
          </table>
        </div>,
      )
      continue
    }

    if (/^\s*>/.test(line)) {
      const quoteLines: string[] = []
      while (index < lines.length && /^\s*>/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^\s*>\s?/, ''))
        index += 1
      }
      blocks.push(<blockquote key={`quote-${blocks.length}`} className="border-l-2 border-pink/50 pl-4 italic text-muted">{renderBlocks(quoteLines.join('\n'))}</blockquote>)
      continue
    }

    const listMatch = line.match(/^\s*(?:([-+*])|(\d+)[.)])\s+(.+)$/)
    if (listMatch) {
      const ordered = Boolean(listMatch[2])
      const items: string[] = []
      const listPattern = ordered ? /^\s*\d+[.)]\s+(.+)$/ : /^\s*[-+*]\s+(.+)$/
      while (index < lines.length) {
        const item = lines[index].match(listPattern)
        if (!item) break
        items.push(item[1])
        index += 1
      }
      const ListTag = ordered ? 'ol' : 'ul'
      blocks.push(<ListTag key={`list-${blocks.length}`} className={ordered ? 'list-decimal space-y-1 pl-6 marker:text-pink' : 'list-disc space-y-1 pl-6 marker:text-pink'}>{items.map((item, i) => <li key={i}><InlineMarkdown source={item} /></li>)}</ListTag>)
      continue
    }

    const paragraph: string[] = [line]
    index += 1
    while (index < lines.length && lines[index].trim() && !/^(#{1,6})\s+/.test(lines[index]) && !/^\s*(>|[-+*]\s+|\d+[.)]\s+|---+\s*$|```|~~~)/.test(lines[index])) {
      if (lines[index].includes('|') && index + 1 < lines.length && isTableDivider(lines[index + 1])) break
      paragraph.push(lines[index])
      index += 1
    }
    blocks.push(<p key={`paragraph-${blocks.length}`}><InlineMarkdown source={paragraph.join(' ')} /></p>)
  }

  return blocks
}

export default function MarkdownContent({ content, className = '' }: { content: string; className?: string }) {
  if (!content.trim()) return null
  return <div className={`markdown-content space-y-5 break-words text-base leading-8 text-muted ${className}`}>{renderBlocks(content)}</div>
}
