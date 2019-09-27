<template>
  <div>
    <b-nav-form>
      <b-form-input
        id="searchText"
        size="sm"
        placeholder="search..."
        :value="searchText"
        @input.native="skillsSearch"
      />
    </b-nav-form>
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
