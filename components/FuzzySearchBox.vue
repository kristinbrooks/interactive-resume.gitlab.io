<template>
  <div>
    <label for="skillsSearchText" />
    <input
      id="skillsSearchText"
      placeholder="search..."
      :value="skillsSearchText"
      @input="skillsSearch"
    />
  </div>
</template>

<script>
import { mapActions, mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      skillsSearchText: (state) => {
        return state.skillsSearchText
      },
    }),
  },
  methods: {
    ...mapActions(['updateSkillsSearchText', 'searchSkills']),
    skillsSearch(e) {
      this.updateSkillsSearchText(e.target.value)
      this.searchSkills(this.skillsSearchText)
    },
  },
}
</script>
