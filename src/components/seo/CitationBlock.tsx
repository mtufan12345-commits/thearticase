interface CitationBlockProps {
  question: string
  answer: string
}

export default function CitationBlock({ question, answer }: CitationBlockProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-gray-900 mb-4">
            {question}
          </h2>
          <p className="text-gray-600 leading-relaxed">{answer}</p>
          <span className="text-xs text-gray-400 mt-2 block">Bron: thearticase.nl</span>
        </div>
      </div>
    </section>
  )
}
