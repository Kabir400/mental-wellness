export default function AIAnalysisCard({ analysis, onClose }) {
  if (!analysis) return null;

  return (
    <div className="mb-8 bg-white rounded-3xl p-8 shadow-xl border-2 border-violet-100 transform origin-top animate-fade-in-down w-full relative overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-fuchsia-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-violet-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="relative z-10 flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center border border-violet-200 shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">AI Insights</h2>
        <button 
          onClick={onClose}
          className="ml-auto text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Close Analysis"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-semibold text-violet-600 uppercase tracking-wider mb-2">Detected Emotion</h3>
          <p className="text-xl font-medium text-slate-900 mb-6">{analysis.emotion}</p>
          
          <h3 className="text-sm font-semibold text-violet-600 uppercase tracking-wider mb-3">Key Themes</h3>
          <div className="flex flex-wrap gap-2">
            {analysis.keywords.map((word, idx) => (
              <span key={idx} className="px-3 py-1 bg-violet-50 text-violet-700 rounded-lg text-sm font-medium border border-violet-100 shadow-sm">
                {word}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-violet-600 uppercase tracking-wider mb-2">Summary</h3>
          <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-inner">
            {analysis.summary}
          </p>
        </div>
      </div>
      
      {/* Inline animation styles for this card */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-10px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </div>
  );
}
