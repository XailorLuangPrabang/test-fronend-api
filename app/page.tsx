import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6">
            <span className="text-2xl font-bold text-white">✨</span>
          </div>
          <h1 className="text-4xl md:text-5xl flex-col-1 font-bold text-white mb-4">
            Welcome to Frontend
          </h1>
          <Link href='/delete' className="text-blue-400 hover:text-blue-300">delete user</Link>
          <p className="text-xl text-slate-300 mb-8">
            A beautiful and modern authentication application
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link 
            href="/register"
            className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/50 hover:-translate-y-1"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>
          
          <Link 
            href="/login"
            className="group relative px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-all duration-300 border border-slate-600 hover:border-slate-500"
          >
            Sign In
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-700">
          <p className="text-sm text-slate-400">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}
