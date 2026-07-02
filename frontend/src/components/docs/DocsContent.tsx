import type { DocPage } from "@/types/types";
import { renderBlock } from "@components/docs/RenderBlock";

interface DocsContentProps {
  page: DocPage;
}

export default function DocsContent({
  page,
}: DocsContentProps) {


  return (
    <article className="mx-auto w-full max-w-4xl">
      {/* Page title */}
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-nova-text md:text-4xl">
          {page.title}
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-7 text-nova-muted md:text-lg md:leading-8">
          {page.description}
        </p>
      </header>

      {/* Blocks */}
      <div className="space-y-2">
        {page.blocks.map((block, index) => (
          <div key={index}>
            {renderBlock(block)}
          </div>
        ))}
      </div>
    </article>
  );
}