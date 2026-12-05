import { useEffect, useState } from 'react';
import { Calculator, Check, ChevronRight, FileText } from 'lucide-react';
import { FORMULES } from '../data';
import type { SimulationDetails } from '../types';

interface Props {
  onSelectionChange: (total: number, details: SimulationDetails) => void;
  onGoToContact: () => void;
}

export default function BudgetSimulator({ onSelectionChange, onGoToContact }: Props) {
  const [selectedId, setSelectedId] = useState('signature');
  const selected = FORMULES.find((item) => item.id === selectedId) ?? FORMULES[1];
  const price = Number(selected.price);

  useEffect(() => {
    onSelectionChange(price, {
      formule: selected.name, formulePrice: price, options: [], optionsPrice: 0,
      includedDistanceKm: 0, travelPrice: 0, totalPrice: price,
    });
  }, [selected, price, onSelectionChange]);

  return (
    <div id="simulator-root" className="relative border border-white/5 bg-[#1D1B19] p-6 shadow-2xl lg:p-8">
      <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-gold-300"><Calculator className="h-4 w-4" /> Your wedding package</div>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-3">
            {FORMULES.map((item) => (
              <button key={item.id} id={`sim-formula-btn-${item.id}`} type="button" aria-pressed={selected.id === item.id} onClick={() => setSelectedId(item.id)} className={`flex flex-col justify-between gap-4 border p-4 text-left transition-colors ${selected.id === item.id ? 'border-gold-400 bg-white/5' : 'border-white/10 hover:border-gold-400/50'}`}>
                <span className="font-serif text-lg text-white">{item.name}</span>
                <span className="text-xs font-light text-white/60">{item.description}</span>
                <span className="font-serif text-xl text-gold-300">From €{item.price}</span>
              </button>
            ))}
          </div>
          <ul className="space-y-3 text-sm text-white/70">{selected.inclusions.map((item) => <li key={item} className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-gold-300" />{item}</li>)}</ul>
        </div>
        <div className="space-y-6 border border-white/10 bg-[#24211F] p-6 lg:col-span-5">
          <h3 className="flex items-center gap-2 font-serif text-xl text-white"><FileText className="h-4 w-4 text-gold-300" /> Your starting estimate</h3>
          <p className="text-sm text-white/70">{selected.name}</p>
          <p className="font-serif text-3xl text-gold-300">From €{selected.price} <span className="font-sans text-xs text-white/50">incl. tax</span></p>
          <p className="border-y border-white/10 py-4 text-sm leading-relaxed text-white/80">Travel expenses are additional. They will be calculated for your wedding location and added to your personalised quote.</p>
          <p className="text-xs leading-relaxed text-white/50">The final price depends on your date, venue, schedule and any additional requests.</p>
          <button type="button" onClick={onGoToContact} className="flex w-full items-center justify-center gap-2 bg-gold-500 px-4 py-4 text-xs font-medium uppercase tracking-widest text-white hover:bg-gold-600">Enquire about this package <ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}
