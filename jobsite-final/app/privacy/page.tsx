
import React from 'react';
import { ChevronLeft, Lock, ShieldCheck, Database, EyeOff } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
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
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Privacy Standards</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12 md:py-20 space-y-12">
        {/* Title Section */}
        <section className="space-y-4">
          <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none">Privacy Policy</h1>
          <p className="text-slate-400 font-medium">Last updated: {lastUpdated}</p>
        </section>

        {/* Introduction */}
        <p className="text-lg text-slate-600 font-medium leading-relaxed font-serif italic border-l-4 border-emerald-100 pl-6">
          Your privacy is as important to us as your craftsmanship is to you. We keep your data secure and use it only to help you run your business.
        </p>

        {/* Policy Sections */}
        <div className="space-y-16">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-emerald-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Data We Collect</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              We collect basic customer information—including <strong>name, address, and phone number</strong>—for the sole purpose of generating accurate invoices and managing your visits. We also store your business settings and invoice history.
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <EyeOff className="w-5 h-5 text-emerald-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Zero Data Selling</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              We have a strict policy: <strong>We do not sell your customer data to third parties.</strong> Your business data belongs to you. We do not use your clients' information for marketing purposes or share it with advertisers.
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Data Security</h2>
            </div>
            <div className="text-slate-600 leading-relaxed font-serif text-lg">
              Your data is stored in secure, encrypted databases provided by industry-leading cloud partners. We implement rigorous access controls to ensure only authorized personnel can handle technical maintenance.
            </div>
          </section>
        </div>

        {/* Footer Note */}
        <div className="pt-20 border-t border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
            JobSite Invoice — Built with Trust
          </p>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
