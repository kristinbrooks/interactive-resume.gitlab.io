import * as types from './mutation_types'

export default {
  [types.LOAD_DATA](state) {
    state.isLoading = true
  },
  [types.LOAD_DATA_SUCCESS](state, data) {
    state.headerName = data.header.name
    state.skills = data.skills
    state.jobs = data.jobs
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
    state.filteredSkills = data[0]
    state.filteredJobs = data[1]
  },
}
