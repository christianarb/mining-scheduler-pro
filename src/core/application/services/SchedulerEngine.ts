// NOTA: Se usa 'import type' para interfaces para evitar el error de "does not provide an export"
import { WorkState, type DayDetail, type SchedulerConfig, type ScheduleResult } from '../../domain/entities/Types';

export class SchedulerEngine {
    public static generate(config: SchedulerConfig): ScheduleResult {
        const { workDays, restDays, inductionDays, totalDrillingGoal } = config;
        // Extendemos el horizonte para visualizar ciclos completos tras la meta
        const totalHorizon = totalDrillingGoal + workDays + restDays; 
        
        const result: ScheduleResult = {
            days: Array.from({ length: totalHorizon }, (_, i) => i),
            s1: this.initEmpty(totalHorizon),
            s2: this.initEmpty(totalHorizon),
            s3: this.initEmpty(totalHorizon),
            drillCount: []
        };

        // 1. S1: Régimen estricto (Ancla del sistema)
        result.s1 = this.calculateRegime(totalHorizon, config, 0);

        // 2. S2: Inicialmente igual a S1, base para el ajuste
        result.s2 = this.calculateRegime(totalHorizon, config, 0);

        // 3. S3: Lógica de "Bridging" (Puente) para mantener 2 perforando
        for (let d = 0; d < totalHorizon; d++) {
            // Contamos cuántos están perforando (P) en este día
            const currentP = (result.s1[d].state === WorkState.P ? 1 : 0) + 
                             (result.s2[d].state === WorkState.P ? 1 : 0);
            
            // Si hay menos de 2 perforando y S3 está libre, S3 debe entrar
            if (currentP < 2 && result.s3[d].state === WorkState.VACIO && d > inductionDays) {
                // Calculamos el inicio para que S3 termine su inducción justo cuando se necesita P
                // Inicio = Día Actual - Días Inducción - 1 (Día de Subida)
                this.injectCycle(result.s3, d - inductionDays - 1, config, totalHorizon);
            }
        }

        // 4. Generar Fila de Validación (#P)
        result.drillCount = result.days.map((_, d) => 
            (result.s1[d].state === WorkState.P ? 1 : 0) + 
            (result.s2[d].state === WorkState.P ? 1 : 0) + 
            (result.s3[d].state === WorkState.P ? 1 : 0)
        );

        return result;
    }

    // Genera la secuencia estándar S-I-P-B-D
    private static calculateRegime(len: number, config: SchedulerConfig, offset: number): DayDetail[] {
        const cycle = config.workDays + config.restDays;
        return Array.from({ length: len }, (_, i) => {
            const d = i + offset;
            const pos = d % cycle;
            
            if (pos === 0) return { state: WorkState.S, label: 'S' };
            if (pos <= config.inductionDays) return { state: WorkState.I, label: 'I' };
            if (pos < config.workDays) return { state: WorkState.P, label: 'P' };
            if (pos === config.workDays) return { state: WorkState.B, label: 'B' };
            return { state: WorkState.D, label: 'D' };
        });
    }

    // Inyecta un ciclo completo en un array existente sin sobrescribir lo anterior
    private static injectCycle(arr: DayDetail[], start: number, config: SchedulerConfig, limit: number) {
        if (start < 0) return;
        const cycleData = this.calculateRegime(config.workDays + config.restDays, config, 0);
        
        cycleData.forEach((val, idx) => {
            if (start + idx < limit) {
                arr[start + idx] = val;
            }
        });
    }

    private static initEmpty(len: number): DayDetail[] {
        return Array(len).fill(null).map(() => ({ state: WorkState.VACIO, label: '-' }));
    }
}
