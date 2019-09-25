export default {
  displayedItemLists(state) {
    return state.searchText ? state.filteredItemLists : state.itemLists
  },
}
