import { useState } from 'react';
import { SchedulerEngine } from './core/application/services/SchedulerEngine';
import { SchedulerGrid } from './presentation/components/scheduler/SchedulerGrid';
// IMPORTANTE: 'type' explicito
import { type SchedulerConfig } from './core/domain/entities/Types';

export default function App() {
    // Estado de configuración con valores por defecto
    const [config, setConfig] = useState<SchedulerConfig>({
        workDays: 14, 
        restDays: 7, 
        inductionDays: 5, 
        totalDrillingGoal: 30
    });

    // Generamos el resultado cada vez que cambia la config (Renderizado reactivo)
    const result = SchedulerEngine.generate(config);

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-800">
            <header className="mb-8 text-center max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
                    Cronograma de Perforación
                </h1>
                <p className="text-slate-500">
                    Planificación automatizada de turnos de supervisores (S1, S2, S3)
                </p>
            </header>

            {/* Panel de Control */}
            <div className="max-w-6xl mx-auto mb-8 bg-white p-6 rounded-xl shadow-lg border border-slate-100">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="flex flex-col">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Días Trabajo (N)</label>
                        <input 
                            type="number" 
                            value={config.workDays} 
                            onChange={e => setConfig({...config, workDays: Number(e.target.value)})} 
                            className="border border-slate-300 p-3 rounded-lg font-bold text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Días Descanso (M)</label>
                        <input 
                            type="number" 
                            value={config.restDays} 
                            onChange={e => setConfig({...config, restDays: Number(e.target.value)})} 
                            className="border border-slate-300 p-3 rounded-lg font-bold text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                     <div className="flex flex-col">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Inducción</label>
                        <input 
                            type="number" 
                            min="1" max="5"
                            value={config.inductionDays} 
                            onChange={e => setConfig({...config, inductionDays: Number(e.target.value)})} 
                            className="border border-slate-300 p-3 rounded-lg font-bold text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                     <div className="flex flex-col">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Meta (Días)</label>
                        <input 
                            type="number" 
                            value={config.totalDrillingGoal} 
                            onChange={e => setConfig({...config, totalDrillingGoal: Number(e.target.value)})} 
                            className="border border-slate-300 p-3 rounded-lg font-bold text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>
                </div>
            </div>

            {/* Visualización de la Grilla */}
            <div className="max-w-[95vw] mx-auto">
                <SchedulerGrid data={result} />
            </div>
        </div>
    );
}
