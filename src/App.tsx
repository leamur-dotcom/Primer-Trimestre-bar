import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Users, 
  Ticket, 
  Receipt, 
  Heart, 
  TrendingUp, 
  TrendingDown, 
  Info,
  LayoutDashboard,
  FileText,
  Star,
  CalendarCheck,
  CalendarX,
  MessageSquare
} from 'lucide-react';
import { cn } from './lib/utils';

// --- DATA ---

const TICKET_DATA = [
  { name: 'Enero', '2025': 31.12, '2026': 36.82, sales25: 44661, sales26: 36998, trans25: 785, trans26: 579 },
  { name: 'Febrero', '2025': 34.19, '2026': 36.12, sales25: 38604, sales26: 36630, trans25: 733, trans26: 664 },
  { name: 'Marzo', '2025': 33.20, '2026': 39.21, sales25: 50227, sales26: 39992, trans25: 736, trans26: 759 },
];

const COMENSALES_DATA = [
  { name: 'Enero', '2025': 1435, '2026': 1005 },
  { name: 'Febrero', '2025': 1129, '2026': 1014 },
  { name: 'Marzo', '2025': 1513, '2026': 1020 },
];

const RECUR_DATA = [
  { name: 'Enero', '2025': 22, '2026': 14 },
  { name: 'Febrero', '2025': 18, '2026': 15 },
  { name: 'Marzo', '2025': 17, '2026': 14 },
];

const SUMMARY_TABLE = [
  { kpi: 'Ventas netas (€)', v2025: [44661, 38604, 50227, 133493], v2026: [36998, 36630, 39992, 113620], var: '-14.8%' },
  { kpi: 'Comensales (Square)', v2025: [1435, 1129, 1513, 4077], v2026: [1005, 1014, 1020, 3039], var: '-25.5%' },
  { kpi: 'Visitas PAX (Local)', v2025: [null, null, null, 2641], v2026: [null, null, null, 2343], var: '-11.3%' },
  { kpi: 'Transacciones', v2025: [785, 733, 736, 2254], v2026: [579, 664, 759, 2002], var: '-11.2%' },
  { kpi: 'Reservas (PAX)', v2025: [null, null, null, 3687], v2026: [null, null, null, 3511], var: '-4.8%' },
  { kpi: 'No Shows', v2025: [null, null, null, 169], v2026: [null, null, null, 182], var: '+7.7%' },
  { kpi: 'Ticket/comensal (€)', v2025: [31.12, 34.19, 33.20, 32.74], v2026: [36.82, 36.12, 39.21, 37.39], var: '+14.2%' },
  { kpi: 'Valoración Int. (Restoo)', v2025: [null, null, null, 9.08], v2026: [null, null, null, 8.23], var: '-9.3%' },
  { kpi: 'Nota Google (Maps)', v2025: [null, null, null, 4.8], v2026: [null, null, null, 4.2], var: '-12.5%' },
  { kpi: 'Opiniones Totales', v2025: [null, null, null, 136], v2026: [null, null, null, 69], var: '-49.3%' },
  { kpi: 'Ahorro comisiones (€)', v2025: [null, null, null, 4482], v2026: [null, null, null, 3426], var: '-23.6%' },
  { kpi: 'Clientes recurrentes', v2025: [148, 114, 117, 449], v2026: [71, 85, 92, 352], var: '-21.6%' },
];

const PYG_DATA = [
  { concept: '1. Importe neto cifra negocios', v2025: 136628.79, v2026: 114886, var: '-15.9%' },
  { concept: '4. Aprovisionamientos', v2025: -54061.88, v2026: -46304, var: '+14.3%' },
  { concept: '6. Gastos de personal', v2025: -57737.69, v2026: -53769, var: '+6.8%' },
  { concept: '7. Otros gastos explotación', v2025: -16126.90, v2026: -13443, var: '+16.6%' },
  { concept: '8. Amortización', v2025: -765.08, v2026: -765, var: '0.0%' },
  { concept: 'RESULTADO DEL EJERCICIO', v2025: 7979.67, v2026: 604, var: '-92.4%', isTotal: true },
];

// --- COMPONENTS ---

const SectionHeader = ({ title, icon: Icon, subtitle }: { title: string, icon: any, subtitle?: string }) => (
  <div className="mb-10 mt-24 first:mt-0">
    <div className="flex items-center gap-4 mb-3">
      <div className="p-3 bg-card apple-card !rounded-2xl !shadow-none border-[#f0f0f2]">
        <Icon className="w-5 h-5 text-accent" />
      </div>
      <h2 className="text-3xl font-display font-bold tracking-tight text-[#1d1d1f]">{title}</h2>
    </div>
    {subtitle && <p className="text-sm font-medium text-zinc-400 ml-16">{subtitle}</p>}
  </div>
);

const KPICard = ({ label, value, sub, icon: Icon, trend }: { trend?: { val: string, isUp: boolean }, [key: string]: any }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="apple-card p-8 flex flex-col justify-between"
  >
    <div className="flex justify-between items-start mb-10">
      <div className="p-3 bg-[#f5f5f7] rounded-2xl">
        <Icon className="w-5 h-5 text-[#86868b]" />
      </div>
      {trend && (
        <span className={cn(
          "text-[10px] font-bold px-3 py-1 rounded-full",
          trend.isUp 
            ? "bg-[#e8f5e9] text-[#2e7d32]" 
            : "bg-[#fbe9e7] text-[#c62828]"
        )}>
          {trend.isUp ? "↑" : "↓"} {trend.val.replace(/[-+]/g, '')}
        </span>
      )}
    </div>
    <div>
      <p className="text-[12px] font-bold text-[#86868b] uppercase tracking-wider mb-2">{label}</p>
      <p className="text-4xl font-display font-bold text-[#1d1d1f] mb-1">{value}</p>
      <p className="text-xs text-[#86868b] font-medium">{sub}</p>
    </div>
  </motion.div>
);

const InsightBox = ({ title, content, type = 'info' }: { title: string, content: string, type?: 'info' | 'warning' | 'danger' }) => {
  const accentColor = type === 'danger' ? '#ff3b30' : type === 'warning' ? '#ff9500' : '#0071e3';
  
  return (
    <div className="apple-card p-10 my-16 bg-[#f5f5f7] border-none shadow-none">
      <div className="flex gap-6 items-start">
        <div className="p-4 rounded-3xl bg-white shadow-sm flex-shrink-0">
          <Info className="w-6 h-6" style={{ color: accentColor }} />
        </div>
        <div>
          <h4 className="text-xl font-bold text-[#1d1d1f] mb-3">{title}</h4>
          <p className="text-[15px] font-medium text-[#424245] leading-relaxed italic">{content}</p>
        </div>
      </div>
    </div>
  );
};

// --- APP ---

export default function App() {
  return (
    <div className="min-h-screen bg-background text-[#1d1d1f] font-sans pb-32">
      {/* Header */}
      <header className="apple-blur border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 bg-[#1d1d1f] rounded-xl flex items-center justify-center text-white font-display text-lg font-bold">TB</div>
             <div className="hidden sm:block">
               <h1 className="text-lg font-bold tracking-tight">Bar Casa Montjuïc</h1>
               <p className="text-[9px] text-zinc-400 uppercase tracking-widest font-black">Executive Performance • T1 2026</p>
             </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-5 py-2 bg-[#f5f5f7] rounded-full">
              <span className="text-[11px] font-bold text-[#1d1d1f]">ENE – MAR 2026</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-20">

        {/* ANALYTICS BLOCK */}
        <section>
          <SectionHeader title="Analíticas" icon={Users} subtitle="Panel de rendimiento operativo y satisfacción del trimestre." />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-10">
            <KPICard label="Gasto Medio" value="37,39 €" sub="Ticket Medio" icon={Ticket} trend={{ val: "+14.2%", isUp: true }} />
            <KPICard label="Visitas (PAX)" value="2.343" sub="Asistencia Total" icon={Users} trend={{ val: "-11.3%", isUp: false }} />
            <KPICard label="Reputación Google" value="4,2" sub="Nota (Máx 5)" icon={Star} trend={{ val: "-12.5%", isUp: false }} />
            <KPICard label="Valorización Int." value="8,23" sub="Nota (Máx 10)" icon={Star} trend={{ val: "-9.3%", isUp: false }} />
            <KPICard label="Fidelización" value="352" sub="Recurrentes" icon={Heart} trend={{ val: "-21.6%", isUp: false }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="apple-card p-8 flex items-center gap-6">
              <div className="p-4 bg-[#f5f5f7] rounded-3xl">
                <CalendarCheck className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Reservas</p>
                <p className="text-2xl font-bold">985 <span className="text-sm font-bold text-danger italic">-9.7%</span></p>
              </div>
            </div>
            <div className="apple-card p-8 flex items-center gap-6 border-danger/50 shadow-danger/5">
              <div className="p-4 bg-danger/10 rounded-3xl">
                <CalendarX className="w-6 h-6 text-danger" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">No Shows</p>
                <p className="text-2xl font-bold">182 <span className="text-sm font-bold text-danger italic">+7.7%</span></p>
              </div>
            </div>
            <div className="apple-card p-8 flex items-center gap-6">
              <div className="p-4 bg-[#f5f5f7] rounded-3xl">
                <MessageSquare className="w-6 h-6 text-zinc-500" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Opiniones</p>
                <p className="text-2xl font-bold">69 <span className="text-sm font-bold text-danger italic">-49.3%</span></p>
              </div>
            </div>
          </div>

          <div className="apple-card p-12 bg-white">
            <p className="text-[12px] font-bold text-[#86868b] mb-12 uppercase tracking-[0.2em] text-center">Volumen de Comensales Square</p>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={COMENSALES_DATA} barGap={12}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f2f2f7" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#86868b', fontWeight: 600 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#86868b', fontWeight: 600 }} />
                  <Tooltip cursor={{ fill: '#f5f5f7', radius: 12 }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="2025" fill="#d2d2d7" radius={[10, 10, 0, 0]} barSize={40} />
                  <Bar dataKey="2026" fill="#0071e3" radius={[10, 10, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-12 pt-10 border-t border-[#f2f2f7] flex justify-center">
              <div className="flex items-center gap-3 px-6 py-3 bg-danger/5 rounded-2xl border border-danger/10">
                <TrendingDown className="w-4 h-4 text-danger" />
                <span className="text-[11px] font-bold text-danger uppercase tracking-wider italic">Variación Trimestral: -25.5% (Square) | -11.3% (PAX)</span>
              </div>
            </div>
          </div>
        </section>

        {/* PYG BLOCK */}
        <section>
          <SectionHeader title="Pérdidas y Ganancias" icon={FileText} subtitle="Análisis de la cuenta de explotación T1 2025 vs 2026." />
          <div className="apple-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#f5f5f7] border-b border-[#e5e7eb]">
                    <th className="px-10 py-6 text-[11px] font-bold text-[#86868b] uppercase tracking-wider">Concepto Financiero</th>
                    <th className="px-6 py-6 text-right text-[11px] font-bold text-[#86868b] uppercase tracking-wider">2025</th>
                    <th className="px-6 py-6 text-right text-[11px] font-bold text-[#86868b] uppercase tracking-wider">2026</th>
                    <th className="px-10 py-6 text-right text-[11px] font-bold text-[#86868b] uppercase tracking-wider">Varianza</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2f2f7]">
                  {PYG_DATA.map((row, i) => (
                    <tr key={i} className={cn(
                      "group transition-colors duration-300",
                      row.isTotal ? "bg-accent/[0.03] font-bold" : "hover:bg-[#fbfbfd]"
                    )}>
                      <td className={cn("px-10 py-5 font-semibold", row.isTotal ? "text-accent" : "text-[#1d1d1f]")}>{row.concept}</td>
                      <td className="px-6 py-5 text-right tabular-nums text-[#86868b]">
                        {row.v2025 !== null ? `${row.v2025.toLocaleString('es-ES')} €` : '—'}
                      </td>
                      <td className="px-6 py-5 text-right tabular-nums text-[#1d1d1f] font-bold">
                        {row.v2026.toLocaleString('es-ES')} €
                      </td>
                      <td className={cn(
                        "px-10 py-5 text-right tabular-nums font-bold italic",
                        row.var.startsWith('+') ? "text-success" : row.var.startsWith('-') ? "text-danger" : "text-zinc-400"
                      )}>{row.var}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SUMMARY TABLE BLOCK */}
        <section>
          <SectionHeader title="Cuadro Resumen" icon={LayoutDashboard} subtitle="Comparativa consolidada de métricas clave." />
          <div className="apple-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#f5f5f7] border-b border-[#e5e7eb]">
                    <th className="px-10 py-6 text-[11px] font-bold text-[#86868b] uppercase tracking-wider">Indicador</th>
                    <th className="px-6 py-6 text-right text-[11px] font-bold text-[#86868b] uppercase tracking-wider">T1 2025</th>
                    <th className="px-6 py-6 text-right text-[11px] font-bold text-[#86868b] uppercase tracking-wider">T1 2026</th>
                    <th className="px-10 py-6 text-right text-[11px] font-bold text-[#86868b] uppercase tracking-wider">Variación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2f2f7]">
                  {SUMMARY_TABLE.map((row, i) => (
                    <tr key={i} className="hover:bg-[#fbfbfd] transition-colors group">
                      <td className="px-10 py-6 font-bold text-[#1d1d1f]">{row.kpi}</td>
                      <td className="px-6 py-6 text-right tabular-nums font-medium text-[#86868b]">
                        {typeof row.v2025[3] === 'number' ? row.v2025[3].toLocaleString('es-ES') : row.v2025[3]}
                      </td>
                      <td className="px-6 py-6 text-right tabular-nums font-bold text-accent">
                        {typeof row.v2026[3] === 'number' ? row.v2026[3].toLocaleString('es-ES') : row.v2026[3]}
                      </td>
                      <td className={cn(
                        "px-10 py-6 text-right font-bold tabular-nums italic",
                        row.var.startsWith('+') ? "text-success" : row.var.startsWith('-') ? "text-danger" : "text-[#86868b]"
                      )}>
                        {row.var}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6 my-16">
            <InsightBox 
              title="Diagnóstico Estratégico Situacional: T1 2026"
              type="danger"
              content="T1 2026 marca un cambio de ciclo crítico. Aunque el negocio mantiene un resultado de explotación positivo (+604€), la rentabilidad ha colapsado un -92,4% respecto al año anterior debido a una caída del -15,9% en la facturación total, que la notable mejora en la eficiencia de costes (+14,3% en aprovisionamientos y +16,6% en gastos operativos) no ha logrado compensar. Estratégicamente, el éxito del nuevo ticket medio (+14,2%) se ve eclipsado por una grave 'crisis de volumen' y fidelidad: las visitas (PAX) caen un -11,3% y perdemos el 'colchón' de clientes recurrentes (-21,6%). El cruce de datos revela un desajuste entre la oferta y la ejecución operativa; la nota de Google identifica los Sábados (3.8) como el foco de pérdida de prestigio por lentitud en cocina y sala. El deterioro de la experiencia —caída en valoración (de 9.08 a 8.23) y desplome del feedback (-49%)— sugiere que el cliente percibe menos valor, lo que sumado al aumento de No Shows (+7,7%), indica una desconexión emocional con la marca. Urge recuperar la calidad percibida y el flujo de clientes antes de que la eficiencia operativa sea insuficiente para sostener el margen."
            />

            <div className="apple-card p-10 bg-white">
              <h4 className="text-xl font-bold text-[#1d1d1f] mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                Recomendaciones Estratégicas
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <p className="text-sm font-bold uppercase tracking-widest text-[#86868b]">1. Refuerzo Operativo</p>
                  <p className="text-[14px] text-[#424245]">Auditoría de procesos en cocina los sábados para reducir drásticamente los tiempos de salida.</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-bold uppercase tracking-widest text-[#86868b]">2. Plan de Fidelización</p>
                  <p className="text-[14px] text-[#424245]">Implementar acciones directas vía base de datos Restoo para recuperar al cliente recurrente perdido en 2026.</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-bold uppercase tracking-widest text-[#86868b]">3. Gestión de Reputación</p>
                  <p className="text-[14px] text-[#424245]">Campaña activa para incentivar reseñas positivas en clientes satisfechos y diluir el impacto de las críticas negativas.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="max-w-7xl mx-auto px-10 text-center text-[#86868b] text-[10px] py-32 border-t border-[#f2f2f7] uppercase tracking-[0.4em] font-bold">
        © 2026 Bar Casa Montjuïc • Analytics Platform • Designed for Excellence
      </footer>
    </div>
  );
}

