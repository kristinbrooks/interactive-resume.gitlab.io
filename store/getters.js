export default {
  displayedSkills(state) {
    return state.skillsSearchText ? state.filteredItemsList : state.skills
  },
}
