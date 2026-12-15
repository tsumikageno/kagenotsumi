import { useRef, useState, type ReactNode } from 'react'
import {
  Clipboard, Download, FileText, FolderOpen, HelpCircle, Redo2,
  Save, Sparkles, Trash2, Undo2, WandSparkles,
} from 'lucide-react'

type FormState = {
  category: string
  request: string
  context: string
  parentTask: string
  subtask: string
  relevantData: string
}

const initialState: FormState = {
  category: 'General Assistance',
  request: '',
  context: '',
  parentTask: '',
  subtask: '',
  relevantData: '',
}

const categories = [
  'General Assistance',
  'Coding & Development',
  'Research & Analysis',
  'Writing & Content',
  'Planning & Strategy',
  'Troubleshooting',
  'Learning & Explanation',
  'Creative Work',
]

const DRAFT_KEY = 'kage-structured-prompt-builder-draft-v1'

function buildPrompt(form: FormState) {
  const sections = [
    'You are an expert assistant. Work carefully, use the context below, and focus on completing the requested task.',
    '',
    '## CATEGORY',
    form.category,
    '',
    '## REQUEST',
    form.request.trim(),
  ]

  if (form.parentTask.trim()) sections.push('', '## PARENT TASK', form.parentTask.trim())
  if (form.subtask.trim()) sections.push('', '## SUBTASK', form.subtask.trim())
  if (form.context.trim()) sections.push('', '## PROJECT / PROBLEM CONTEXT', form.context.trim())
  if (form.relevantData.trim()) sections.push('', '## RELEVANT DATA, CODE, OR LOGS', form.relevantData.trim())

  sections.push(
    '',
    '## HOW TO RESPOND',
    '- Read all supplied context before proposing a solution.',
    '- Keep existing decisions, constraints, naming, and architecture unless the request explicitly asks to change them.',
    '- Do not invent missing facts or claim that work, tests, or checks were completed unless they were actually verified.',
    '- If essential information is missing, ask a focused clarification; otherwise state reasonable assumptions and proceed.',
    '- Give a practical, structured response with the result first and important caveats clearly identified.',
  )

  return sections.join('\n')
}

function FieldLabel({ htmlFor, children, optional = false }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[11px] font-semibold text-text">
      {children} {optional && <span className="font-normal text-faint">(optional)</span>}
    </label>
  )
}

function Count({ value, max }: { value: string; max: number }) {
  return <span className="pointer-events-none absolute bottom-2 right-3 text-[9px] text-faint">{value.length} / {max}</span>
}

export default function StructuredPromptBuilder() {
  const [form, setForm] = useState<FormState>(initialState)
  const [history, setHistory] = useState<FormState[]>([])
  const [future, setFuture] = useState<FormState[]>([])
  const [generated, setGenerated] = useState('')
  const [notice, setNotice] = useState('')
  const [showHelp, setShowHelp] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(true)
  const fileInput = useRef<HTMLInputElement>(null)

  const canGenerate = Boolean(form.request.trim())
  const prompt = generated

  const update = (key: keyof FormState, value: string) => {
    setHistory((items) => [...items.slice(-39), form])
    setFuture([])
    setForm((current) => ({ ...current, [key]: value }))
    setNotice('')
  }

  const undo = () => {
    if (!history.length) return
    setFuture((items) => [form, ...items])
    setForm(history[history.length - 1])
    setHistory((items) => items.slice(0, -1))
  }

  const redo = () => {
    if (!future.length) return
    setHistory((items) => [...items, form])
    setForm(future[0])
    setFuture((items) => items.slice(1))
  }

  const generate = () => {
    if (!canGenerate) {
      setNotice('Add your request first, then generate the structured prompt.')
      return
    }
    setGenerated(buildPrompt(form))
    setNotice('Prompt generated. Review it, then copy or download.')
  }

  const copy = async () => {
    if (!prompt) return
    try {
      await navigator.clipboard.writeText(prompt)
      setNotice('Prompt copied to clipboard.')
    } catch {
      setNotice('Clipboard access was blocked. Select the output and copy it manually.')
    }
  }

  const saveDraft = () => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form))
      setNotice('Draft saved in this browser on this device.')
    } catch {
      setNotice('Could not save the draft in this browser.')
    }
  }

  const loadDraft = () => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) {
        setNotice('No saved draft found in this browser.')
        return
      }
      const parsed = JSON.parse(raw) as Partial<FormState>
      setHistory((items) => [...items.slice(-39), form])
      setFuture([])
      setForm({ ...initialState, ...parsed })
      setNotice('Saved draft loaded.')
    } catch {
      setNotice('The saved draft could not be read.')
    }
  }

  const loadFile = async (file?: File) => {
    if (!file) return
    const text = await file.text()
    setHistory((items) => [...items.slice(-39), form])
    setFuture([])
    setForm((current) => ({ ...current, relevantData: text.slice(0, 5000) }))
    setNotice(text.length > 5000 ? 'File loaded. Content was trimmed to the 5,000-character field limit.' : 'File content loaded into Relevant Data / Code.')
    if (fileInput.current) fileInput.current.value = ''
  }

  const download = () => {
    if (!prompt) return
    const blob = new Blob([prompt], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'kage-structured-prompt.txt'
    anchor.click()
    URL.revokeObjectURL(url)
    setNotice('Prompt downloaded.')
  }

  const clear = () => {
    setHistory((items) => [...items.slice(-39), form])
    setFuture([])
    setForm(initialState)
    setGenerated('')
    setNotice('Form cleared.')
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-7 sm:pt-14">
      <header className="relative mb-8 overflow-hidden border border-line bg-surface px-6 py-9 sm:px-10 sm:py-12">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-pink/5 blur-3xl" />
        <p className="relative text-[10px] font-semibold tracking-[0.28em] text-pink">KAGE NO TSUMI · AI UTILITIES</p>
        <h1 className="font-display glow-heading relative mt-4 max-w-3xl text-5xl font-light leading-[0.95] sm:text-7xl">
          Structured <span className="italic text-pink">Prompt.</span>
        </h1>
        <p className="relative mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Give your next AI conversation the context it needs. Organize the request, project background, task hierarchy, and supporting material into one clear prompt.
        </p>
        <div className="relative mt-6 flex flex-wrap gap-2 text-[9px] font-bold tracking-[0.16em] text-muted">
          {['CONTEXT FIRST', 'CODE + LOGS', 'PROMPT OUTPUT', 'LOCAL DRAFT'].map((tag) => <span key={tag} className="border border-line px-3 py-2">{tag}</span>)}
        </div>
      </header>

      <section className="border border-line bg-surface p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold">Request Details</h2>
            <p className="mt-1 text-[11px] text-muted">Fill in the sections below to generate a well-structured prompt.</p>
          </div>
          <span className="text-[9px] tracking-[0.16em] text-pink">01 / INPUT</span>
        </div>

        <div className="mb-5 max-w-xl">
          <FieldLabel htmlFor="prompt-category">Category</FieldLabel>
          <select id="prompt-category" value={form.category} onChange={(event) => update('category', event.target.value)} className="w-full border border-line bg-black px-3 py-3 text-xs text-text outline-none focus:border-pink">
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>

        <div className="mb-5">
          <FieldLabel htmlFor="prompt-request">Request <span className="text-pink">*</span></FieldLabel>
          <div className="relative">
            <textarea id="prompt-request" value={form.request} onChange={(event) => update('request', event.target.value)} maxLength={1000} rows={4} placeholder="Clearly describe what you need help with..." className="w-full resize-y border border-line bg-black p-3 pb-7 font-mono text-xs leading-6 text-text outline-none placeholder:text-faint focus:border-pink" />
            <Count value={form.request} max={1000} />
          </div>
        </div>

        <div className="mb-6">
          <FieldLabel htmlFor="prompt-context" optional>Context</FieldLabel>
          <div className="relative">
            <textarea id="prompt-context" value={form.context} onChange={(event) => update('context', event.target.value)} maxLength={2000} rows={3} placeholder="Provide background information about your project or problem..." className="w-full resize-y border border-line bg-black p-3 pb-7 font-mono text-xs leading-6 text-text outline-none placeholder:text-faint focus:border-pink" />
            <Count value={form.context} max={2000} />
          </div>
        </div>

        <div className="border border-line bg-black/40 p-4 sm:p-5">
          <button type="button" onClick={() => setAdvancedOpen((open) => !open)} aria-expanded={advancedOpen} className="flex w-full items-center justify-between text-left text-[11px] font-bold">
            <span>Advanced Prompt Configuration</span>
            <span className="text-pink">{advancedOpen ? '−' : '+'}</span>
          </button>
          {showHelp && <p className="mt-2 text-[10px] leading-5 text-muted">Use these fields to connect this request to a larger project, define a smaller work item, or provide source material. They are optional.</p>}
          {advancedOpen && <>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel htmlFor="prompt-parent" optional>Parent Task</FieldLabel>
              <div className="relative">
                <input id="prompt-parent" value={form.parentTask} onChange={(event) => update('parentTask', event.target.value)} maxLength={200} placeholder="e.g., NOOK redesign and maintenance" className="w-full border border-line bg-black px-3 py-3 pr-16 text-xs text-text outline-none placeholder:text-faint focus:border-pink" />
                <Count value={form.parentTask} max={200} />
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="prompt-subtask" optional>Subtask</FieldLabel>
              <div className="relative">
                <input id="prompt-subtask" value={form.subtask} onChange={(event) => update('subtask', event.target.value)} maxLength={150} placeholder="e.g., Improve library import flow" className="w-full border border-line bg-black px-3 py-3 pr-16 text-xs text-text outline-none placeholder:text-faint focus:border-pink" />
                <Count value={form.subtask} max={150} />
              </div>
            </div>
          </div>
          <div className="mt-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <FieldLabel htmlFor="prompt-data" optional>Relevant Data / Code</FieldLabel>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-[9px] font-bold tracking-wider text-muted transition hover:text-pink">
                <FolderOpen size={12} /> LOAD TEXT FILE
                <input ref={fileInput} type="file" accept=".txt,.md,.json,.ts,.tsx,.js,.jsx,.css,.log" className="sr-only" onChange={(event) => loadFile(event.target.files?.[0])} />
              </label>
            </div>
            <div className="relative">
              <textarea id="prompt-data" value={form.relevantData} onChange={(event) => update('relevantData', event.target.value)} maxLength={5000} rows={6} placeholder="Paste relevant code snippets, data structures, logs, error messages, or source excerpts here..." className="w-full resize-y border border-line bg-black p-3 pb-7 font-mono text-xs leading-6 text-text outline-none placeholder:text-faint focus:border-pink" />
              <Count value={form.relevantData} max={5000} />
            </div>
          </div>
          </>}
        </div>

        <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button type="button" onClick={generate} disabled={!canGenerate} className="inline-flex items-center justify-center gap-2 bg-pink px-5 py-3 text-[10px] font-extrabold tracking-[0.16em] text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
            <WandSparkles size={14} /> GENERATE STRUCTURED PROMPT
          </button>
          <div className="flex flex-wrap items-center gap-1 border border-line bg-black p-1">
            <button type="button" onClick={undo} disabled={!history.length} aria-label="Undo" title="Undo" className="p-2 text-muted transition hover:text-pink disabled:opacity-30"><Undo2 size={14} /></button>
            <button type="button" onClick={redo} disabled={!future.length} aria-label="Redo" title="Redo" className="p-2 text-muted transition hover:text-pink disabled:opacity-30"><Redo2 size={14} /></button>
            <span className="mx-1 h-5 w-px bg-line" />
            <button type="button" onClick={saveDraft} aria-label="Save draft" title="Save draft in this browser" className="p-2 text-muted transition hover:text-pink"><Save size={14} /></button>
            <button type="button" onClick={loadDraft} aria-label="Load saved draft" title="Load saved draft" className="p-2 text-muted transition hover:text-pink"><FolderOpen size={14} /></button>
            <button type="button" onClick={() => fileInput.current?.click()} aria-label="Load text file" title="Load text file" className="p-2 text-muted transition hover:text-pink"><FileText size={14} /></button>
            <button type="button" onClick={download} disabled={!prompt} aria-label="Download prompt" title="Download generated prompt" className="p-2 text-muted transition hover:text-pink disabled:opacity-30"><Download size={14} /></button>
            <button type="button" onClick={() => setShowHelp((open) => !open)} aria-label="Help" title="Help" className="p-2 text-muted transition hover:text-pink"><HelpCircle size={14} /></button>
            <button type="button" onClick={clear} aria-label="Clear form" title="Clear form" className="p-2 text-muted transition hover:text-pink"><Trash2 size={14} /></button>
          </div>
        </div>
        {notice && <p role="status" className="mt-3 text-[10px] leading-5 text-pink">{notice}</p>}
      </section>

      <section className="mt-6 border border-line bg-surface p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold">Generated Prompt</h2>
            <p className="mt-1 text-[11px] text-muted">{prompt ? 'Review the output, then copy or download it.' : 'Ready to copy and use once generated.'}</p>
          </div>
          <span className="text-[9px] tracking-[0.16em] text-pink">02 / OUTPUT</span>
        </div>
        <div className="mt-5 min-h-[260px] border border-line bg-black p-4 sm:p-5">
          {prompt ? (
            <textarea aria-label="Generated prompt output" readOnly value={prompt} rows={16} className="min-h-[260px] w-full resize-y bg-transparent font-mono text-xs leading-6 text-text outline-none" />
          ) : (
            <div className="flex min-h-[250px] flex-col items-center justify-center text-center">
              <Sparkles size={22} className="text-pink/60" />
              <p className="mt-3 text-xs italic text-muted">Prompt output will appear here.</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={copy} disabled={!prompt} className="inline-flex items-center gap-2 bg-pink px-4 py-3 text-[10px] font-extrabold tracking-[0.14em] text-black transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"><Clipboard size={14} /> COPY PROMPT</button>
          <button type="button" onClick={download} disabled={!prompt} className="inline-flex items-center gap-2 border border-line px-4 py-3 text-[10px] font-bold tracking-[0.14em] text-text transition hover:border-pink disabled:cursor-not-allowed disabled:opacity-40"><Download size={14} /> DOWNLOAD .TXT</button>
        </div>
      </section>

      <p className="mt-5 text-center text-[10px] leading-5 text-faint">Your input stays in this browser. Saving a draft stores it in this browser on this device; generating or downloading a prompt does not send it to an AI service.</p>
    </main>
  )
}
