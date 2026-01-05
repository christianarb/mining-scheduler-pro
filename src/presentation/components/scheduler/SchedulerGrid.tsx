import React from 'react';
import { WorkState, type ScheduleResult } from '../../../core/domain/entities/Types'; // Import type corregido

const COLORS: Record<string, string> = {
    [WorkState.S]: 'bg-blue-600 text-white',
    [WorkState.I]: 'bg-orange-400 text-black',
    [WorkState.P]: 'bg-green-500 text-white',
    [WorkState.B]: 'bg-red-600 text-white',
    [WorkState.D]: 'bg-gray-300 text-gray-700',
    [WorkState.VACIO]: 'bg-white text-gray-300'
};

export const SchedulerGrid: React.FC<{ data: ScheduleResult }> = ({ data }) => {
    return (
        <div className="p-6 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto border rounded-xl max-h-[80vh]">
                <table className="w-full text-[11px] border-collapse font-mono relative">
                    <thead className="bg-slate-900 text-white z-20 sticky top-0">
                        <tr>
                            <th className="p-3 border-r border-slate-700 sticky left-0 bg-slate-900 z-30 shadow-lg">DIA</th>
                            {data.days.map(d => (
                                <th key={d} className="p-2 border-r border-slate-700 min-w-[35px] text-center">{d}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {['s1', 's2', 's3'].map(sup => (
                            <tr key={sup} className="border-b hover:bg-slate-50 transition-colors">
                                <td className="p-3 font-bold border-r sticky left-0 bg-slate-50 uppercase z-10 shadow-[2px_0_5px_rgba(0,0,0,0.1)] text-slate-800">
                                    {sup}
                                </td>
                                {(data as any)[sup].map((day: any, i: number) => (
                                    <td 
                                        key={i} 
                                        className={'p-2 border-r text-center font-bold ' + (COLORS[day.state as WorkState] || '')}
                                    >
                                        {day.label}
                                    </td>
                                ))}
                            </tr>
                        ))}
                        {/* Fila de Validación Crítica */}
                        <tr className="bg-slate-100 font-black border-t-2 border-slate-300">
                            <td className="p-3 border-r sticky left-0 bg-slate-200 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.1)] text-slate-900">
                                #P
                            </td>
                            {data.drillCount.map((c, i) => {
                                // Validamos solo después de los primeros días de arranque para evitar falsos positivos iniciales
                                const isError = c !== 2 && i > 5; 
                                return (
                                    <td 
                                        key={i} 
                                        className={'p-2 border-r text-center ' + (isError ? 'bg-red-500 text-white animate-pulse' : 'text-slate-700')}
                                    >
                                        {c}
                                    </td>
                                );
                            })}
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Leyenda de Colores */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-bold uppercase justify-center">
                {Object.entries(COLORS).map(([key, color]) => (
                    <div key={key} className="flex items-center gap-2 border px-3 py-1 rounded-full shadow-sm">
                        <div className={'w-4 h-4 rounded-full ' + color}></div>
                        <span className="text-slate-600">{key === 'VACIO' ? 'Libre' : key}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
