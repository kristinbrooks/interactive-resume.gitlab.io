export default {
  displayedSkills(state) {
    return state.skillsSearchText ? state.filteredSkillsList : state.skills
  },
}
