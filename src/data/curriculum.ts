import { Level, Unit } from '../types/circuit';
import { UNIT_1 } from './units/unit1';
import { UNIT_2 } from './units/unit2';
import { UNIT_3 } from './units/unit3';

export const CURRICULUM: Unit[] = [UNIT_1, UNIT_2, UNIT_3];

export const ALL_LEVELS: Level[] = CURRICULUM.flatMap((unit) => unit.levels);

export function getLevelById(levelId: number): Level | undefined {
  return ALL_LEVELS.find((lvl) => lvl.id === levelId);
}

export function getUnitById(unitId: number): Unit | undefined {
  return CURRICULUM.find((unit) => unit.id === unitId);
}

export function getUnitByLevelId(levelId: number): Unit | undefined {
  return CURRICULUM.find((unit) => unit.levels.some((lvl) => lvl.id === levelId));
}
