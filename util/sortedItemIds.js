import * as R from 'ramda'

export default function sortedItemIds(sortBy, allItems, itemIdsToSort) {
  if (sortBy === 'default') {
    return itemIdsToSort
  }

  const byId = allItems.byId
  const nameSort = (itemIdA, itemIdB) =>
    byId[itemIdA].name.localeCompare(byId[itemIdB].name)
  const startSort = (itemIdA, itemIdB) => {
    const diff = byId[itemIdA].startMillis - byId[itemIdB].startMillis
    if (diff === 0) {
      return nameSort(itemIdA, itemIdB)
    }
    return diff
  }
  const endSort = (itemIdA, itemIdB) => {
    const diff = byId[itemIdA].endMillis - byId[itemIdB].endMillis
    if (diff === 0) {
      return nameSort(itemIdA, itemIdB)
    }
    return diff
  }
  let sortAlgorithm
  switch (sortBy) {
    case 'alphabetical':
      sortAlgorithm = nameSort
      break
    case 'start':
      sortAlgorithm = startSort
      break
    case 'end':
      sortAlgorithm = endSort
      break
    default:
      break
  }
  const sortedItemIds = R.sort(sortAlgorithm, itemIdsToSort)
  return sortedItemIds
}
