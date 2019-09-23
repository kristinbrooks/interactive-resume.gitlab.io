import Fuse from 'fuse.js'
import * as R from 'ramda'

export default function search(keys, items, pattern) {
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

  // fuse.js doesn't like the raw observer-enhanced state objects for searching,
  // so convert them into plain objects.
  // TODO: make this generic to just work off of keys instead of hardcoded id/desc
  const plainObjectItems = R.map(
    (item) => ({ id: item.id, desc: item.desc }),
    items
  )

  const fuse = new Fuse(plainObjectItems, options)
  const foundIds = fuse.search(pattern)
  return R.filter(
    (item) => R.find((foundId) => foundId === item.id)(foundIds),
    items
  )
}
