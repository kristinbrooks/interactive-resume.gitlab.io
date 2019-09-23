<template>
  <div>
    <label for="searchText" />
    <input
      id="searchText"
      placeholder="search..."
      :value="searchText"
      @input="skillsSearch"
    />
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      searchText: (state) => {
        return state.searchText
      },
    }),
  },
  methods: {
    ...mapActions(['updateSearchText', 'searchItemLists']),
    skillsSearch(e) {
      this.updateSearchText(e.target.value)
      this.searchItemLists(this.searchText)
    },
  },
}
</script>
