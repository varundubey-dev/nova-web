import type {
  DocBlock,
  ExampleBlock,
  HeroBlock,
  ListBlock,
  NoteBlock,
  SectionBlock,
  SeeAlsoBlock,
  TableBlock,
  WarningBlock,
} from "@/types/types";
import { DOC_PAGES } from "@data/docs/pages";
import { Link } from "react-router";
import { AlertTriangle, ArrowRight, BookOpen, Info } from "lucide-react";

import CodeBlock from "@components/docs/CodeBlock";

function renderHero(block: HeroBlock) {
  return (
    <div className="mb-10">
      <p className="text-base leading-7 text-nova-muted md:text-[17px] md:leading-8">
        {block.summary}
      </p>
    </div>
  );
}

function renderSection(block: SectionBlock) {
  return (
    <section
      id={block.id}
      className={block.divider ? "border-t border-nova-border pt-10" : "pt-8"}
    >
      <h2 className="mb-3 text-xl font-semibold text-nova-text md:text-2xl">
        {block.title}
      </h2>

      {block.description && (
        <p className="text-sm leading-7 text-nova-muted md:text-base">
          {block.description}
        </p>
      )}
    </section>
  );
}

function renderTable(block: TableBlock) {
  return (
   <div className="my-6 overflow-x-auto rounded-xl border border-nova-border">
      {block.title && (
        <div className="border-b border-nova-border bg-nova-bg px-4 py-2.5 text-sm font-medium text-nova-text">
          {block.title}
        </div>
      )}

      <table className="w-full">
        <thead className="bg-nova-bg">
          <tr>
            {block.columns.map((column) => (
              <th
                key={column}
                className="border-b border-nova-border px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-nova-text md:text-sm"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-nova-border last:border-none"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-2.5 text-xs text-nova-muted md:text-sm"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderExample(block: ExampleBlock) {
  return (
    <div className="my-6">
      {block.title && (
        <h3 className="mb-2 text-base font-semibold text-nova-text md:text-lg">
          {block.title}
        </h3>
      )}

      {block.description && (
        <p className="mb-3 text-sm leading-7 text-nova-muted">{block.description}</p>
      )}

      <CodeBlock code={block.code} />

      {block.result && (
        <div className="mt-4 overflow-hidden rounded-xl border border-nova-border bg-nova-surface">
          <div className="border-b border-nova-border bg-nova-bg px-4 py-2 text-[11px] uppercase tracking-wider text-nova-muted">
            {block.result.label}
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap p-4 text-xs font-mono text-nova-text md:text-sm">
            {block.result.content}
          </pre>
        </div>
      )}
    </div>
  );
}

function renderNote(block: NoteBlock) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
      <Info size={17} className="mt-0.5 shrink-0 text-blue-400" />

      <div>
        {block.title && (
          <h4 className="mb-1 text-sm font-semibold text-nova-text">{block.title}</h4>
        )}

        <p className="text-sm leading-7 text-nova-muted">{block.content}</p>
      </div>
    </div>
  );
}

function renderWarning(block: WarningBlock) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
      <AlertTriangle size={17} className="mt-0.5 shrink-0 text-yellow-400" />

      <div>
        {block.title && (
          <h4 className="mb-1 text-sm font-semibold text-nova-text">{block.title}</h4>
        )}

        <p className="text-sm leading-7 text-nova-muted">{block.content}</p>
      </div>
    </div>
  );
}

function renderList(block: ListBlock) {
  return (
    <div className="my-6">
      <h3 className="mb-3 text-base font-semibold text-nova-text md:text-lg">
        {block.title}
      </h3>

      <ul className="space-y-2">
        {block.items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <ArrowRight size={14} className="mt-1 shrink-0 text-nova-blue" />

            <span className="text-sm leading-7 text-nova-muted">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function renderSeeAlso(block: SeeAlsoBlock) {
  return (
    <div className="mt-10 rounded-xl border border-nova-border bg-nova-surface p-5">
      <div className="mb-3 flex items-center gap-2">
        <BookOpen size={17} className="text-nova-blue" />

        <h3 className="text-sm font-semibold text-nova-text">See Also</h3>
      </div>

      <div className="space-y-2">
        {block.slugs.map((slug) => {
          const page = DOC_PAGES.get(slug);

          return (
            <Link
              key={slug}
              to={`/docs/${slug}`}
              className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-nova-muted transition-colors hover:bg-nova-bg hover:text-nova-blue"
            >
              <ArrowRight size={13} className="shrink-0" />

              <span>{page?.title ?? slug}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function renderBlock(block: DocBlock) {
  switch (block.type) {
    case "hero":
      return renderHero(block);

    case "section":
      return renderSection(block);

    case "table":
      return renderTable(block);

    case "example":
      return renderExample(block);

    case "note":
      return renderNote(block);

    case "warning":
      return renderWarning(block);

    case "list":
      return renderList(block);

    case "see-also":
      return renderSeeAlso(block);

    default:
      return null;
  }
}
