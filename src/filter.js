export function filterWatches(list, { collection = '', material = '', max = Infinity, sort = '' } = {}) {
  const out = list.filter((w) => (!collection || w.collection === collection) && (!material || w.material === material) && w.price <= max);
  if (sort === 'asc') out.sort((a, b) => a.price - b.price);
  if (sort === 'desc') out.sort((a, b) => b.price - a.price);
  return out;
}
