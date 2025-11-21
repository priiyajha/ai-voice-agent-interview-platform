import Head from "next/head";

export default function Home() {
  const studentUrl = process.env.NEXT_PUBLIC_STUDENT_URL || "#/";
  const recruiterUrl = process.env.NEXT_PUBLIC_RECRUITER_URL || "#/";
  const showPlaceholder = !process.env.NEXT_PUBLIC_STUDENT_URL || !process.env.NEXT_PUBLIC_RECRUITER_URL;

  return (
    <>
      <Head>
        <title>PrepWise - AI Voice Agent Interview Platform</title>
        <meta name="description" content="PrepWise is an AI-powered voice agent interview platform designed to help students practice interviews and recruiters streamline hiring." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center px-4 py-12">
        <main className="w-full max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              PrepWise
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-4 font-light">
              AI Voice Agent Interview Platform
            </p>
            <p className="text-base md:text-lg text-blue-200 max-w-3xl mx-auto">
              Elevate your interview preparation with AI-powered voice agents. 
              Practice realistic scenarios or streamline your hiring process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-8">
            <a
              href={studentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-offset-4 focus:ring-offset-gray-900"
              aria-label="Access Student Module - Practice interviews with AI voice agents"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                  <svg 
                    className="w-10 h-10 md:w-12 md:h-12 text-white" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" 
                    />
                  </svg>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Student Module
                </h2>
                <p className="text-blue-100 text-base md:text-lg leading-relaxed">
                  Practice with AI-powered mock interviews, get real-time feedback, 
                  and build confidence for your next opportunity.
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-blue-600/0 group-hover:from-blue-400/10 group-hover:to-blue-600/10 rounded-2xl transition-all duration-300" />
            </a>

            <a
              href={recruiterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 md:p-12 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-offset-4 focus:ring-offset-gray-900"
              aria-label="Access Recruiter Module - Streamline hiring with AI voice interviews"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                  <svg 
                    className="w-10 h-10 md:w-12 md:h-12 text-white" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                    />
                  </svg>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Recruiter Module
                </h2>
                <p className="text-purple-100 text-base md:text-lg leading-relaxed">
                  Streamline your hiring process with automated AI interviews, 
                  candidate assessments, and intelligent screening.
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/0 to-purple-600/0 group-hover:from-purple-400/10 group-hover:to-purple-600/10 rounded-2xl transition-all duration-300" />
            </a>
          </div>

          {showPlaceholder && (
            <div 
              className="bg-yellow-900/30 border border-yellow-500/50 rounded-lg p-4 text-center"
              role="alert"
              aria-live="polite"
            >
              <p className="text-yellow-200 text-sm">
                <strong>Note:</strong> Module URLs not configured. Add <code className="bg-black/30 px-2 py-1 rounded">NEXT_PUBLIC_STUDENT_URL</code> and <code className="bg-black/30 px-2 py-1 rounded">NEXT_PUBLIC_RECRUITER_URL</code> to environment variables.
              </p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
