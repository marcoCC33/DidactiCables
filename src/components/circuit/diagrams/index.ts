import React from 'react';
import { CircuitDiagramId } from '../../../types/circuit';

// Unit 1 · Level 1
import { CircuitU1N1Example } from './unit-1/level-1/circuit-u1-n1-example';
import { CircuitU1N1E1 } from './unit-1/level-1/circuit-u1-n1-e1';
import { CircuitU1N1E2 } from './unit-1/level-1/circuit-u1-n1-e2';
import { CircuitU1N1E3 } from './unit-1/level-1/circuit-u1-n1-e3';
import { CircuitU1N1E4 } from './unit-1/level-1/circuit-u1-n1-e4';

// Unit 1 · Level 2
import { CircuitU1N2Example } from './unit-1/level-2/circuit-u1-n2-example';
import { CircuitU1N2E1 } from './unit-1/level-2/circuit-u1-n2-e1';
import { CircuitU1N2E2 } from './unit-1/level-2/circuit-u1-n2-e2';
import { CircuitU1N2E3 } from './unit-1/level-2/circuit-u1-n2-e3';
import { CircuitU1N2E4 } from './unit-1/level-2/circuit-u1-n2-e4';

// Unit 2 · Level 3
import { CircuitU2N3T1 } from './unit-2/level-3/circuit-u2-n3-t1';
import { CircuitU2N3Example1 } from './unit-2/level-3/circuit-u2-n3-example-1';
import { CircuitU2N3Example2 } from './unit-2/level-3/circuit-u2-n3-example-2';
import { CircuitU2N3E1 } from './unit-2/level-3/circuit-u2-n3-e1';
import { CircuitU2N3E2 } from './unit-2/level-3/circuit-u2-n3-e2';
import { CircuitU2N3E3 } from './unit-2/level-3/circuit-u2-n3-e3';
import { CircuitU2N3E4 } from './unit-2/level-3/circuit-u2-n3-e4';

// Unit 2 · Level 4
import { CircuitU2N4Example } from './unit-2/level-4/circuit-u2-n4-example';
import { CircuitU2N4E1 } from './unit-2/level-4/circuit-u2-n4-e1';
import { CircuitU2N4E2 } from './unit-2/level-4/circuit-u2-n4-e2';
import { CircuitU2N4E3 } from './unit-2/level-4/circuit-u2-n4-e3';
import { CircuitU2N4E4 } from './unit-2/level-4/circuit-u2-n4-e4';

// Unit 3 · Level 5
import { CircuitU3N5Example } from './unit-3/level-5/circuit-u3-n5-example';
import { CircuitU3N5E1 } from './unit-3/level-5/circuit-u3-n5-e1';
import { CircuitU3N5E2 } from './unit-3/level-5/circuit-u3-n5-e2';
import { CircuitU3N5E3 } from './unit-3/level-5/circuit-u3-n5-e3';
import { CircuitU3N5E4 } from './unit-3/level-5/circuit-u3-n5-e4';

// Unit 3 · Level 6
import { CircuitU3N6T1 } from './unit-3/level-6/circuit-u3-n6-t1';
import { CircuitU3N6T2 } from './unit-3/level-6/circuit-u3-n6-t2';
import { CircuitU3N6T3 } from './unit-3/level-6/circuit-u3-n6-t3';
import { CircuitU3N6T4 } from './unit-3/level-6/circuit-u3-n6-t4';
import { CircuitU3N6Example } from './unit-3/level-6/circuit-u3-n6-example';
import { CircuitU3N6E1 } from './unit-3/level-6/circuit-u3-n6-e1';
import { CircuitU3N6E2 } from './unit-3/level-6/circuit-u3-n6-e2';
import { CircuitU3N6E3 } from './unit-3/level-6/circuit-u3-n6-e3';
import { CircuitU3N6E4 } from './unit-3/level-6/circuit-u3-n6-e4';

export const DIAGRAM_REGISTRY: Record<CircuitDiagramId, React.FC> = {
  // Unit 1 · Level 1
  'circuit-u1-n1-example': CircuitU1N1Example,
  'circuit-u1-n1-e1': CircuitU1N1E1,
  'circuit-u1-n1-e2': CircuitU1N1E2,
  'circuit-u1-n1-e3': CircuitU1N1E3,
  'circuit-u1-n1-e4': CircuitU1N1E4,

  // Unit 1 · Level 2
  'circuit-u1-n2-example': CircuitU1N2Example,
  'circuit-u1-n2-e1': CircuitU1N2E1,
  'circuit-u1-n2-e2': CircuitU1N2E2,
  'circuit-u1-n2-e3': CircuitU1N2E3,
  'circuit-u1-n2-e4': CircuitU1N2E4,

  // Unit 2 · Level 3
  'circuit-u2-n3-t1': CircuitU2N3T1,
  'circuit-u2-n3-example-1': CircuitU2N3Example1,
  'circuit-u2-n3-example-2': CircuitU2N3Example2,
  'circuit-u2-n3-e1': CircuitU2N3E1,
  'circuit-u2-n3-e2': CircuitU2N3E2,
  'circuit-u2-n3-e3': CircuitU2N3E3,
  'circuit-u2-n3-e4': CircuitU2N3E4,

  // Unit 2 · Level 4
  'circuit-u2-n4-example': CircuitU2N4Example,
  'circuit-u2-n4-e1': CircuitU2N4E1,
  'circuit-u2-n4-e2': CircuitU2N4E2,
  'circuit-u2-n4-e3': CircuitU2N4E3,
  'circuit-u2-n4-e4': CircuitU2N4E4,

  // Unit 3 · Level 5
  'circuit-u3-n5-example': CircuitU3N5Example,
  'circuit-u3-n5-e1': CircuitU3N5E1,
  'circuit-u3-n5-e2': CircuitU3N5E2,
  'circuit-u3-n5-e3': CircuitU3N5E3,
  'circuit-u3-n5-e4': CircuitU3N5E4,

  // Unit 3 · Level 6
  'circuit-u3-n6-t1': CircuitU3N6T1,
  'circuit-u3-n6-t2': CircuitU3N6T2,
  'circuit-u3-n6-t3': CircuitU3N6T3,
  'circuit-u3-n6-t4': CircuitU3N6T4,
  'circuit-u3-n6-example': CircuitU3N6Example,
  'circuit-u3-n6-e1': CircuitU3N6E1,
  'circuit-u3-n6-e2': CircuitU3N6E2,
  'circuit-u3-n6-e3': CircuitU3N6E3,
  'circuit-u3-n6-e4': CircuitU3N6E4,
};
