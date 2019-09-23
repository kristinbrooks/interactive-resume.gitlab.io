import * as types from './mutation_types'

export default {
  [types.LOAD_DATA](state) {
    state.isLoading = true
  },
  [types.LOAD_DATA_SUCCESS](state, data) {
    state.skills = data.skills
    state.isLoading = false
  },
  [types.LOAD_DATA_FAILURE](state, data) {
    state.skills = data
    state.isLoading = false
  },
  [types.UPDATE_SKILLS_SEARCH_TEXT](state, data) {
    state.skillsSearchText = data
  },
  [types.SEARCH_SKILLS_SUCCESS](state, data) {
    state.filteredSkills = data
  },
}
