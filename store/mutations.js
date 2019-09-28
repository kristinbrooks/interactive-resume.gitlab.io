import * as R from 'ramda'
import marked from 'marked'
import * as types from './mutation_types'
import defaultNormalizedStructure from './defaultNormalizedStateStructure'

export default {
  [types.LOAD_DATA](state) {
    state.isLoading = true
  },
  [types.LOAD_DATA_SUCCESS](state, data) {
    loadDataSuccess(state, data)
  },
  [types.LOAD_DATA_FAILURE](state, data) {
    state.error = data
    state.isLoading = false
  },
  [types.UPDATE_SEARCH_TEXT](state, data) {
    state.searchText = data
    console.log('IN UPDATE_SEARCH_TEXT MUTATION')
    console.log(state.isLoading)
    state.isLoading = true
    console.log(state.isLoading)
  },
  [types.SEARCH_START](state) {
    console.log('IN SEARCH_START MUTATION')
    console.log(state.isLoading)
    state.isLoading = true
    console.log(state.isLoading)
  },
  [types.SEARCH_SUCCESS](state, data) {
    state.filteredItemIds = data
    console.log('IN SEARCH_SUCCESS MUTATION')
    console.log(state.isLoading)
    state.isLoading = false
    console.log(state.isLoading)
  },
}

function loadDataSuccess(state, data) {
  state.headerName = data.header.name
  state.headerContact = data.header.contact

  // https://github.com/ramda/ramda/issues/2091
  const forEachObjIndexed = R.addIndex(R.forEachObjIndexed)

  // exclude non-list entries in data
  const onlyListData = R.pickBy((_, k) => k !== 'header')(data)

  // declare temp objects to build up state
  const lists = defaultNormalizedStructure()
  const items = defaultNormalizedStructure()

  // iterate over the lists
  let itemId = 0
  forEachObjIndexed((list, listName, _, idx) => {
    const listId = idx + 1
    const itemIdsForThisList = []

    // iterate over the items in this list
    R.forEach((item) => {
      itemId = itemId + 1
      const htmlDesc = marked(item.desc)
      const searchableDesc = stripHtml(htmlDesc)
      items.byId[itemId] = {
        id: itemId, // denormalize id into item for more efficient searching
        name: item.name,
        markdownDesc: item.desc, // raw unformatted markdown
        htmlDesc, // formatted markdown
        searchableDesc, // stripped of any markdown or html tags
      }
      itemIdsForThisList.push(itemId)
      items.allIds.push(itemId)
    })(list)

    // store this list into lists
    lists.byId[listId] = { name: listName, itemIds: itemIdsForThisList }
    lists.allIds.push(listId)
  })(onlyListData)

  // NOTE 1: arrays in state cannot be updated directly, or vuex may not detect changes
  // See: https://vuejs.org/v2/guide/reactivity.html#Change-Detection-Caveats
  // NOTE 2: the normalized state structure tree of data "tables" MUST be populated
  //         from the "bottom" or "leaves" up.  Otherwise there will be references
  //         to items which do not yet exist
  state.items = items
  state.lists = lists
  state.isLoading = false
}

function stripHtml(html) {
  const element = document.createElement('div')
  element.innerHTML = html
  return element.textContent || ''
}
