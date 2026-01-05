export enum WorkState {
    S = 'S', 
    I = 'I', 
    P = 'P', 
    B = 'B', 
    D = 'D', 
    VACIO = '-'
}

export interface DayDetail {
    state: WorkState;
    label: string;
}

export interface SchedulerConfig {
    workDays: number;
    restDays: number;
    inductionDays: number;
    totalDrillingGoal: number;
}

export interface ScheduleResult {
    days: number[];
    s1: DayDetail[];
    s2: DayDetail[];
    s3: DayDetail[];
    drillCount: number[];
}
