<template>
  <div>
    <b-nav-form>
      <b-form-input
        id="search-text"
        size="sm"
        placeholder="search..."
        :value="searchText"
        @input.native="skillsSearch"
      />
      <div
        v-if="isLoading"
        class="spinner-border text-light mx-1"
        role="status"
      >
        <span class="sr-only">Searching...</span>
      </div>
    </b-nav-form>
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'

export default {
  computed: {
    ...mapState(['searchText', 'isLoading']),
  },
  methods: {
    ...mapActions(['updateSearchText', 'filterItemsFlow']),
    skillsSearch(e) {
      this.updateSearchText(e.target.value)
      this.filterItemsFlow(this.searchText)
    },
  },
}
</script>
