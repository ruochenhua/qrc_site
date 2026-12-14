import { stations } from './geography';

export type Charm = (typeof stations)[number]['charm'];
type Store = Pick<Storage, 'getItem' | 'setItem'>;

// One key per station so two tabs passing different stops cannot erase each
// other's collection. Mileage and the latest postmark belong to this run only.
export function createSouvenirs(storage?: Store) {
  const collected = new Set<Charm>();
  const key = (id: Charm) => 'qrc.railway.souvenir.v1.' + id;
  for (const { charm } of stations) {
    try {
      if (storage?.getItem(key(charm)) === '1') collected.add(charm);
    } catch {
      // Private browsing may deny storage access.
    }
  }
  function visit(metres: number) {
    const before = collected.size;
    for (const { offset, charm } of stations) {
      if (metres < offset || collected.has(charm)) continue;
      collected.add(charm);
      try {
        storage?.setItem(key(charm), '1');
      } catch {
        // Keep the charm in this tab if storage is full or unavailable.
      }
    }
    return collected.size !== before;
  }
  return { collected, visit };
}
