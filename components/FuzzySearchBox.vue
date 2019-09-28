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
    ...mapState({
      searchText: (state) => {
        return state.searchText
      },
      isLoading: (state) => {
        console.log('IN FUZZYSEARCHBOX COMPONENT isLoading, state.isLoading=')
        console.log(state.isLoading)
        return state.isLoading
      },
    }),
  },
  methods: {
    ...mapActions(['updateSearchText', 'performSearch']),
    skillsSearch(e) {
      this.updateSearchText(e.target.value)
      this.performSearch(this.searchText)
    },
  },
}
</script>
