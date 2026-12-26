import { unit1 } from './unit1';

export const missions = [...unit1];
export const missionById = (id: string) => missions.find((m) => m.id === id);
