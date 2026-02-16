export default function PublicInvoice({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-md mx-auto p-6 bg-slate-50 min-h-screen">
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
        <h1 className="text-2xl font-black text-slate-900 mb-2">Invoice Preview</h1>
        <p className="text-slate-500 text-sm mb-8">Job ID: {params.id}</p>

        {/* Example of the Room-Grouping Logic */}
        <div className="space-y-6">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Kitchen</h2>
            <div className="flex justify-between text-slate-700">
              <span>Leaky Faucet Repair</span>
              <span className="font-bold">$85</span>
            </div>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Living Room</h2>
            <div className="flex justify-between text-slate-700">
              <span>Shelf Mounting</span>
              <span className="font-bold">$120</span>
            </div>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-dashed border-slate-200">
          <div className="flex justify-between items-center mb-8">
            <span className="text-slate-500 font-medium">Total Balance</span>
            <span className="text-3xl font-black text-slate-900">$205.00</span>
          </div>
          <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg shadow-blue-200 shadow-lg active:scale-95 transition-all">
            Pay Invoice
          </button>
        </div>
      </div>
    </div>
  );
}