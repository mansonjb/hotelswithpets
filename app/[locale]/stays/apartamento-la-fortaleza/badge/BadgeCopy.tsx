'use client'

import { useState } from 'react'

export default function BadgeCopy({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback: select the textarea content
      const ta = document.getElementById('badge-code') as HTMLTextAreaElement | null
      if (ta) {
        ta.focus()
        ta.select()
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2200)
      }
    }
  }

  return (
    <div className="border-[1.6px] border-ink rounded-[18px] bg-white shadow-hard-sm overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-5 py-3 border-b-[1.6px] border-ink">
        <span className="eyebrow">Código del badge</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 font-semibold text-[14px] px-4 py-2 border-[1.6px] border-ink rounded-[11px] bg-lime text-ink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          style={{ boxShadow: '3px 3px 0 #3024eb' }}
        >
          {copied ? 'Copiado' : 'Copiar código'}
        </button>
      </div>
      <textarea
        id="badge-code"
        readOnly
        value={code}
        rows={9}
        onFocus={(e) => e.currentTarget.select()}
        className="w-full resize-none bg-cream text-ink font-mono text-[12.5px] leading-[1.6] px-5 py-4 outline-none"
      />
    </div>
  )
}
