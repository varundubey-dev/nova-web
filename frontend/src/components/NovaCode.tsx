import { useEffect, useMemo, useState } from "react";
import { tokenize } from "@api/tokenizer";
import { renderTokens } from "@syntax/renderTokens";
import type { Token, SemanticToken } from "@syntax/token";

interface NovaCodeProps {
  code: string;
  className?: string;
  showLineNumbers?: boolean;
}

export default function NovaCode({
  code,
  className = "",
  showLineNumbers = false,
}: NovaCodeProps) {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [semanticTokens, setSemanticTokens] = useState<SemanticToken[]>([]);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let retry: ReturnType<typeof setTimeout>;

    async function load() {
      try {
        const result = await tokenize(code);

        if (cancelled) return;

        setTokens(result.tokens);
        setSemanticTokens(result.semantic);
        setFallback(false);
      } catch (err) {
        if (cancelled) return;

        console.error(err);

        setTokens([]);
        setSemanticTokens([]);
        setFallback(true);

        retry = setTimeout(load, 1000);
      }
    }

    load();

    return () => {
      cancelled = true;
      clearTimeout(retry);
    };
  }, [code]);

  const rendered = useMemo(
    () => renderTokens(tokens, semanticTokens),
    [tokens, semanticTokens],
  );

  if (fallback) {
    const lines = code.split("\n");

    if (showLineNumbers) {
      return (
        <div className={`nova-code-block overflow-hidden ${className}`}>
          <div className="flex">
            <div className="select-none py-4 pl-4 pr-3 text-right text-nova-muted-dark text-sm font-mono leading-[1.7] border-r border-nova-border min-w-12">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <div className="flex-1 py-4 px-4 overflow-x-auto">
              <pre className="text-sm font-mono leading-[1.7] whitespace-pre-wrap wrap-break-word">
                {code}
              </pre>
            </div>
          </div>
        </div>
      );
    }

    return (
      <pre
        className={`text-sm font-mono leading-[1.7] whitespace-pre-wrap wrap-break-word ${className}`}
      >
        {code}
      </pre>
    );
  }

  if (showLineNumbers) {
    return (
      <div className={`nova-code-block overflow-hidden ${className}`}>
        <div className="flex">
          <div className="select-none py-4 pl-4 pr-3 text-right text-nova-muted-dark text-sm font-mono leading-[1.7] border-r border-nova-border min-w-12">
            {rendered.nodes.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          <div className="flex-1 py-4 px-4 overflow-x-auto">
            <pre className="text-sm font-mono leading-[1.7] whitespace-pre-wrap wrap-break-word">
              {rendered.nodes.map((line, i) => (
                <div key={i}>{line.length ? line : "\u00A0"}</div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <pre
      className={`text-sm font-mono leading-[1.7] whitespace-pre-wrap wrap-break-word ${className}`}
    >
      {rendered.nodes.map((line, i) => (
        <div key={i}>{line.length ? line : "\u00A0"}</div>
      ))}
    </pre>
  );
}
