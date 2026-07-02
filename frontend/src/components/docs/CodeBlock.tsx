import { useState } from "react";
import { Copy, Check } from "lucide-react";
import NovaCode from "@components/NovaCode";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({
  code,
  language = "nova",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="group overflow-hidden rounded-xl border border-nova-border bg-nova-surface my-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-nova-border bg-nova-bg px-4 py-2.5">
        <span className="font-mono text-xs text-nova-muted">
          {language}
        </span>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-nova-muted transition-colors hover:bg-nova-border hover:text-nova-text"
        >
          {copied ? (
            <>
              <Check size={13} className="text-nova-green" />
              <span className="text-nova-green">Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code */}
      <div className="overflow-x-auto p-4">
        <NovaCode code={code} />
      </div>
    </div>
  );
}