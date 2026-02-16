
import React from 'react';
import { ChevronLeft, Scale, ShieldAlert, Gavel, UserCheck } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onBack }) => {
  const lastUpdated = "October 24, 2023";

  return (
    <div className="min-h-full bg-white font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-slate-900 transition-colors tap-target"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </button>
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Legal Document</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12 md:py-20 space-y-12">
        {/* Title Section */}
        <section className="space-y-4">
          <div className="bg-indigo-50 w-12 h-12 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
            <Scale className="w-6 h-6" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Terms of Service</h1>
          <p className="text-slate-400 font-medium">Last updated: {lastUpdated}</p>
        </section>

        {/* Introduction */}
        <p className="text-lg text-slate-600 font-medium leading-relaxed font-serif italic border-l-4 border-indigo-100 pl-6">
          By using JobSite Invoice, you agree to the following terms and conditions. These terms govern your use of our platform and outline our relationship with you.
        </p>

        {/* Terms Sections */}
        <div className="space-y-16">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Gavel className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">The Handyman Clause</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              <strong>Administrative Tracking Only:</strong> This application is provided solely for administrative tracking, visit management, and invoice generation. The use of this app <strong>does not imply or create a contract for labor</strong> between JobSite Invoice (the app provider) and any homeowner or third-party client. All service agreements and physical labor are the sole responsibility of the independent contractor using the platform.
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-500" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Liability Limitation</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              JobSite Invoice is not liable for any property damage, personal injury, or disputes arising from the services performed by users. We facilitate the paperwork; the work itself is managed entirely between you and your client.
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <UserCheck className="w-5 h-5 text-indigo-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">User Obligations</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              You are responsible for the accuracy of all data entered, including tax rates, supply costs, and labor descriptions. Always review your invoices before sending them.
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="pt-20 border-t border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
            JobSite Invoice — Professionalism for the Trades
          </p>
        </div>
      </main>
    </div>
  );
};

export default TermsOfService;
