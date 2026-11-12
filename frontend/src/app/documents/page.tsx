import { fetchDocuments, isPdf } from "@/lib/api-documents";
import { getImageUrl } from "@/lib/api-services";
import { FileText, Download, ExternalLink } from "lucide-react";

export default async function DocumentsPage() {
  const docs = await fetchDocuments();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Документы и лицензии
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Официальные документы центра DeNAL. Все файлы доступны для просмотра и скачивания.
          </p>
        </div>

        {docs.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Документы пока не добавлены.
          </div>
        ) : (
          <div className="space-y-2.5 sm:space-y-4">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="bg-brand-milk rounded-xl sm:rounded-2xl p-3.5 sm:p-6 hover:bg-brand-50 transition-colors"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-white text-brand-500 flex items-center justify-center flex-shrink-0">
                    <FileText size={18} className="sm:hidden" />
                    <FileText size={24} className="hidden sm:block" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-graphite mb-0.5 sm:mb-1 leading-tight">
                      {doc.title}
                    </h3>
                    {doc.description && (
                      <p className="text-xs sm:text-sm text-graphite/70 mb-2 sm:mb-3 leading-snug">
                        {doc.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-3">
                      <a
                        href={getImageUrl(doc.file)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-brand-500 hover:text-brand-900 transition-colors"
                      >
                        <ExternalLink size={12} className="sm:hidden" />
                        <ExternalLink size={16} className="hidden sm:block" />
                        Открыть
                      </a>
                      <a
                        href={getImageUrl(doc.file)}
                        download
                        className="inline-flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-brand-500 hover:text-brand-900 transition-colors"
                      >
                        <Download size={12} className="sm:hidden" />
                        <Download size={16} className="hidden sm:block" />
                        Скачать
                      </a>
                      <span className="text-[10px] sm:text-xs text-gray-400">
                        {isPdf(doc.file) ? "PDF" : "Изображение"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}