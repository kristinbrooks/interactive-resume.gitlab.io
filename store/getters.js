export default {
  displayedSkills(state) {
    return state.searchText ? state.filteredSkills : state.skills
  },
  displayedJobs(state) {
    return state.searchText ? state.filteredJobs : state.jobs
  },
}
