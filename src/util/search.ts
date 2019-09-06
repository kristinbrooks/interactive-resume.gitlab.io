import Fuse from 'fuse.js'
import * as R from 'ramda'
import {Item, Items} from '../store/state'

export default function search(keys: string[], items: Items, pattern: string) {
  const options: Fuse.FuseOptions<Item> = {
    id: 'name',
    // TODO: Why doesn't this typecheck???
    // @ts-ignore
    keys: keys,
    threshold: 0,
    tokenize: true,
  }

  const fuse = new Fuse<Item>(items, options)
  const foundIds = fuse.search(pattern)
  const inFoundIds = (item: Item) => {
    // TODO: Why doesn't this typecheck???
    // @ts-ignore
    return R.includes(item.name, foundIds)
  }
  const matchingItems = R.filter(inFoundIds, items)
  return matchingItems
}
