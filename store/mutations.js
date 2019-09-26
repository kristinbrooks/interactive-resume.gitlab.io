import * as R from 'ramda'
import * as types from './mutation_types'

export default {
  [types.LOAD_DATA](state) {
    state.isLoading = true
  },
  [types.LOAD_DATA_SUCCESS](state, data) {
    state.headerName = data.header.name
    state.headerContact = data.header.contact

    const itemListKeys = R.reject((k) => k === 'header')(R.keysIn(data))
    state.itemListKeys = itemListKeys
    const newItemLists = {}
    R.forEach((itemListKey) => (newItemLists[itemListKey] = data[itemListKey]))(
      itemListKeys
    )
    // NOTE: state.itemLists CANNOT be updated directly, or vuex will not detect changes
    // See: https://vuejs.org/v2/guide/reactivity.html#Change-Detection-Caveats
    state.itemLists = newItemLists
    state.isLoading = false
  },
  [types.LOAD_DATA_FAILURE](state, data) {
    state.error = data
    state.isLoading = false
  },
  [types.UPDATE_SEARCH_TEXT](state, data) {
    state.searchText = data
  },
  [types.SEARCH_SUCCESS](state, data) {
    state.filteredItemLists = data
  },
}
