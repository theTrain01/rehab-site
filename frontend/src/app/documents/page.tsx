import { fetchDocuments, isPdf } from "@/lib/api-documents";
import { getImageUrl } from "@/lib/api-services";
import { FileText, Download, ExternalLink } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Документы и лицензии",
  description:
    "Лицензии, свидетельства и разрешительные документы центра реабилитации DeNAL.",
  alternates: {
    canonical: "/documents",
  },
};

export default async function DocumentsPage() {
  const documents = await fetchDocuments();

  return (
    <div className="min-h-screen bg-white py-8 sm:py-14 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-6 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-brand-900 mb-2 sm:mb-4">
            Документы и лицензии
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-graphite/70">
            Официальные документы центра DeNAL.
          </p>
        </div>

        {documents.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Документы пока не добавлены.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-6">
            {documents.map((doc) => (
              <a
                key={doc.id}
                href={getImageUrl(doc.file)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                  <FileText size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-graphite group-hover:text-brand-500 transition-colors mb-1">
                    {doc.title}
                  </h3>
                  {doc.description && (
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-2 line-clamp-2">
                      {doc.description}
                    </p>
                  )}
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-brand-500 font-medium">
                    {isPdf(doc.file) ? (
                      <>
                        <Download size={14} />
                        Скачать PDF
                      </>
                    ) : (
                      <>
                        <ExternalLink size={14} />
                        Открыть
                      </>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}