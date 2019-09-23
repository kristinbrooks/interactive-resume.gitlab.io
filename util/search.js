import Fuse from 'fuse.js'
import * as R from 'ramda'

export default function search(keys, itemLists, pattern) {
  // NOTES:
  // This function assumes all IDs are globally unique
  // It handles either a flat array, or a one-level-deep array of nested flat arrays

  const options = {
    id: 'id',
    keys,
    threshold: 0.1,
    tokenize: true,
    location: 1,
    distance: 100,
    maxPatternLength: 32,
    minMatchCharLength: 1,
  }

  const alreadyFlat = !Array.isArray(itemLists[0])
  const itemList = alreadyFlat ? itemLists : R.flatten(itemLists)

  // fuse.js doesn't like the raw observer-enhanced state objects for searching,
  // so convert them into plain objects.
  // TODO: make this generic to just work off of keys instead of hardcoded id/desc
  const plainObjectItems = R.map(
    (item) => ({ id: item.id, desc: item.desc }),
    itemList
  )

  const fuse = new Fuse(plainObjectItems, options)
  const foundIds = fuse.search(pattern)
  if (alreadyFlat) {
    return itemsWithFoundIds(foundIds, itemList)
  }
  return R.map((itemList) => itemsWithFoundIds(foundIds, itemList), itemLists)
}

function itemsWithFoundIds(foundIds, items) {
  return R.filter((item) => isItemIdInFoundIds(item, foundIds), items)
}

function isItemIdInFoundIds(item, foundIds) {
  return R.find((foundId) => foundId === item.id)(foundIds)
}
