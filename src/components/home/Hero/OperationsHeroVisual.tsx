'use client';

import { ArrowRight, Bell, Bot, CheckCircle2, CreditCard, Database, LayoutDashboard, MessageSquare, Settings, TrendingUp, Users, Workflow } from 'lucide-react';

const stages = [
  { name: 'Nuevos leads', value: '24 activos', amount: '$3,200', color: 'cyan' },
  { name: 'Calificados IA', value: '18 en curso', amount: '$5,400', color: 'amber' },
  { name: 'Propuesta', value: '9 enviados', amount: '$8,900', color: 'violet' },
  { name: 'Cerrados', value: '15 ganados', amount: '$12,535', color: 'emerald' },
] as const;

export function OperationsHeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[660px] select-none px-2 pb-4 pt-8 sm:px-8 sm:py-12" aria-label="Demostración conceptual de CRM, inteligencia artificial y pagos">
      <div aria-hidden="true" className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-teal-400/10 to-purple-500/20 blur-2xl" />
      <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-200/70 bg-white/95 shadow-2xl shadow-slate-900/20 backdrop-blur-md dark:border-slate-700/70 dark:bg-[#0d1922]/95 dark:shadow-black/50">
        <header className="flex items-center justify-between border-b border-slate-200/80 px-4 py-3 dark:border-slate-800">
          <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/15 text-cyan-600 dark:text-cyan-300"><Workflow size={14}/></span><b className="text-xs text-slate-800 dark:text-slate-100">SinergIA Tech</b><span className="text-xs text-slate-400">/ Dashboard</span></div>
          <div className="flex items-center gap-3 text-slate-500"><span className="relative"><Bell size={14}/><i className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-rose-500"/></span><span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 text-[9px] font-bold text-white">SG</span></div>
        </header>
        <div className="grid grid-cols-12">
          <aside className="col-span-3 hidden flex-col justify-between border-r border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-[#091219]/80 sm:flex">
            <nav className="space-y-1 text-[10px]">
              <SideItem icon={LayoutDashboard} label="Dashboard" active/><SideItem icon={Users} label="Clientes"/><SideItem icon={CreditCard} label="Pagos" badge/><SideItem icon={Workflow} label="Flujos IA"/>
            </nav><div className="flex items-center gap-2 border-t border-slate-200 pt-2 text-[10px] text-slate-500 dark:border-slate-800"><Settings size={13}/>Sistema activo</div>
          </aside>
          <div className="col-span-12 space-y-3 p-3 sm:col-span-9 sm:p-4">
            <div className="grid grid-cols-2 gap-2.5">
              <Metric title="Ingresos" value="$1,568.99" change="+51.35%" color="cyan"/>
              <Metric title="Ventas CRM" value="$12,535" change="Mensual" color="teal"/>
            </div>
            <section className="rounded-xl border border-slate-200/70 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-[#11202c]">
              <div className="mb-2.5 flex justify-between text-[10px] font-semibold text-slate-700 dark:text-slate-200"><span>CRM Pipeline</span><span className="font-normal text-slate-400">Vista de demostración</span></div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{stages.map((stage)=><Stage key={stage.name} {...stage}/>)}</div>
            </section>
          </div>
        </div>
      </div>
      <div className="relative z-20 mx-auto mt-3 w-fit max-w-full rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-xl sm:mt-4 dark:border-slate-700/80 dark:bg-[#132531]/95">
        <div className="flex items-center gap-3 sm:gap-4">{[{icon:MessageSquare,label:'Web / WhatsApp',tone:'from-cyan-500 to-blue-600'},{icon:Bot,label:'Agente IA',tone:'from-teal-400 to-cyan-600'},{icon:Database,label:'CRM',tone:'from-indigo-500 to-purple-600'}].map(({icon:Icon,label,tone},i)=><div className="flex items-center gap-2" key={label}><div className="flex flex-col items-center gap-1"><span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${tone} text-white shadow-lg`}><Icon size={17}/></span><span className="text-[9px] text-slate-600 dark:text-slate-300">{label}</span></div>{i<2&&<ArrowRight size={13} className="text-slate-400"/>}</div>)}</div>
      </div>
      <div className="relative z-20 mt-3 flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-xl sm:absolute sm:-left-2 sm:top-0 sm:mt-0 sm:max-w-[260px] dark:border-slate-700/80 dark:bg-[#132531]/95">
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-900 text-xs font-bold text-white ring-2 ring-emerald-500/40">CL<span className="absolute -bottom-1 -right-1 rounded-full bg-emerald-500 p-1"><MessageSquare size={10}/></span></span>
        <div><p className="text-[9px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">WhatsApp API</p><p className="text-[11px] font-medium text-slate-800 dark:text-slate-100">Nuevo lead calificado por IA</p><p className="flex items-center gap-1 text-[10px] font-semibold text-cyan-600 dark:text-cyan-400"><ArrowRight size={11}/>Agendado en CRM</p></div>
      </div>
      <div className="relative z-20 mt-3 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-xl sm:absolute sm:-bottom-1 sm:-right-2 sm:mt-0 sm:min-w-[205px] dark:border-slate-700/80 dark:bg-[#132531]/95">
        <div className="flex items-center gap-2"><CheckCircle2 size={17} className="text-emerald-500"/><b className="text-xs text-slate-900 dark:text-white">Pago aprobado</b></div><ul className="mt-1.5 space-y-1 text-[10px] text-slate-600 dark:text-slate-300"><li className="flex gap-2"><i className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400"/>PayPhone Ecuador</li><li className="flex gap-2"><i className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400"/>Conciliado con éxito</li></ul>
      </div>
    </div>
  );
}

function SideItem({icon:Icon,label,active=false,badge=false}:{icon:typeof Bot;label:string;active?:boolean;badge?:boolean}) {
  return <div className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${active?'bg-cyan-500/10 font-medium text-cyan-700 dark:text-cyan-300':'text-slate-500 dark:text-slate-400'}`}><Icon size={13}/><span>{label}</span>{badge&&<span className="ml-auto rounded bg-emerald-500/15 px-1 text-[8px] text-emerald-600 dark:text-emerald-400">OK</span>}</div>;
}

function Metric({title,value,change,color}:{title:string;value:string;change:string;color:'cyan'|'teal'}) {
  const line=color==='cyan'?'#06b6d4':'#2dd4bf';
  return <div className="rounded-xl border border-slate-200/70 bg-slate-50/60 p-2.5 dark:border-slate-800 dark:bg-[#11202c]"><div className="flex items-baseline justify-between gap-1"><div><p className="text-[9px] text-slate-500 dark:text-slate-400">{title}</p><p className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">{value}</p></div><span className="text-[8px] font-semibold text-emerald-500">{change}</span></div><svg viewBox="0 0 200 55" className="mt-1.5 h-8 w-full" aria-hidden="true"><path d="M0,45 Q30,38 55,40 T105,25 T155,22 T200,8" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round"/></svg></div>;
}

function Stage({name,value,amount,color}:{name:string;value:string;amount:string;color:'cyan'|'amber'|'violet'|'emerald'}) {
  const classes={cyan:'border-cyan-500 text-cyan-600 dark:text-cyan-400',amber:'border-amber-500 text-amber-600 dark:text-amber-400',violet:'border-violet-500 text-violet-600 dark:text-violet-400',emerald:'border-emerald-500 text-emerald-600 dark:text-emerald-400'};
  return <div className={`rounded-lg border-t-2 bg-white p-2 shadow-sm dark:bg-[#162836] ${classes[color]}`}><p className="truncate text-[9px] font-semibold text-slate-800 dark:text-slate-100">{name}</p><p className="mt-0.5 text-[8px] text-slate-500 dark:text-slate-400">{value}</p><div className="mt-2 flex items-center justify-between"><span className="text-[9px] font-medium">{amount}</span><TrendingUp size={11}/></div></div>;
}
