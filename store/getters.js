export default {
  displayedSkills(state) {
    return state.searchText ? state.filteredSkills : state.skills
  },
}
