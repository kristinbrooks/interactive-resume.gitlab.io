export default {
  displayedSkills(state) {
    return state.skillsSearchText ? state.filteredSkills : state.skills
  },
}
