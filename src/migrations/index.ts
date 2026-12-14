import * as migration_20261125_171351 from './20261125_171351';
import * as migration_20261210_080011 from './20261210_080011';

export const migrations = [
  {
    up: migration_20261125_171351.up,
    down: migration_20261125_171351.down,
    name: '20261125_171351',
  },
  {
    up: migration_20261210_080011.up,
    down: migration_20261210_080011.down,
    name: '20261210_080011'
  },
];
