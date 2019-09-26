<template>
  <div>
    <label for="searchText" />
    <b-form-input
      id="searchText"
      placeholder="search..."
      :value="searchText"
      @input.native="skillsSearch"
    />
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'
import { BFormInput } from 'bootstrap-vue'

export default {
  components: {
    BFormInput,
  },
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
