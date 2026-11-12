import type { Page } from "@/lib/api-pages";

export function PageContent({ page }: { page: Page }) {
  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-4 sm:mb-6 md:mb-8 leading-tight">
          {page.h1 || page.title}
        </h1>

        <div
          className="prose prose-brand max-w-none text-graphite/80 text-sm sm:text-base leading-relaxed
            [&_h2]:text-lg [&_h2]:sm:text-xl [&_h2]:md:text-2xl [&_h2]:font-serif [&_h2]:text-brand-900 [&_h2]:mt-6 [&_h2]:sm:mt-8 [&_h2]:mb-2 [&_h2]:sm:mb-3 [&_h2]:leading-tight
            [&_h3]:text-base [&_h3]:sm:text-lg [&_h3]:md:text-xl [&_h3]:font-serif [&_h3]:text-brand-900 [&_h3]:mt-5 [&_h3]:sm:mt-6 [&_h3]:mb-1.5 [&_h3]:sm:mb-2
            [&_p]:mb-3 [&_p]:sm:mb-4 [&_p]:leading-relaxed
            [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:sm:pl-6 [&_ul]:mb-3 [&_ul]:sm:mb-4 [&_ul]:space-y-1 [&_ul]:sm:space-y-2
            [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:sm:pl-6 [&_ol]:mb-3 [&_ol]:sm:mb-4 [&_ol]:space-y-1 [&_ol]:sm:space-y-2
            [&_li]:leading-relaxed
            [&_em]:text-brand-500 [&_em]:not-italic [&_em]:font-medium
            [&_a]:text-brand-500 [&_a]:hover:underline [&_a]:break-words
            [&_strong]:font-semibold [&_strong]:text-graphite
            [&_blockquote]:border-l-4 [&_blockquote]:border-brand-300 [&_blockquote]:pl-3 [&_blockquote]:sm:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_blockquote]:my-3"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />

        <p className="text-xs sm:text-sm text-gray-400 mt-8 sm:mt-12">
          Последнее обновление: {new Date().toLocaleDateString("ru-RU")}
        </p>
      </div>
    </div>
  );
}