import * as R from 'ramda'
import transformDataToState from '../util/transformData'
import * as types from './mutation_types'

export default {
  [types.LOAD_DATA_START](state) {
    state.isLoading = true
  },
  [types.LOAD_DATA_SUCCESS](state, data) {
    transformDataToState(data, state)
  },
  [types.LOAD_DATA_FAILURE](state, data) {
    state.error = data
    state.isLoading = false
  },
  [types.UPDATE_SEARCH_TEXT](state, data) {
    state.searchText = data
  },
  [types.UPDATE_LIST_SORT_BY](state, data) {
    const list = state.lists.byId[data.listId]
    list.sortBy = data.sortBy
  },
  [types.RESET_LISTS_SORT_BY](state, { getters }) {
    // NOTE: Using getters in mutations is not officially supported, but you
    // can pass them from the action as a hack.  See:
    // https://github.com/vuejs/vuex/issues/684
    // https://stackoverflow.com/a/43259220/25192
    R.forEachObjIndexed((list) => (list.sortBy = 'default'), getters.lists)
  },
  [types.UPDATE_SELECTED_SKILL_LEVELS](state, data) {
    state.selectedSkillLevels = data
  },
  [types.FILTER_ITEMS_SUCCESS](state, data) {
    state.filteredItemIds = data
  },
}
