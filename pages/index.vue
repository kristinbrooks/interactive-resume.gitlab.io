<template>
  <div class="container">
    <div>
      <h1>Skills</h1>
      <h2>Items</h2>
      <skills-list :skills="skills" />
      <h2>Filtered Items</h2>
      <fuzzy-search-box />
      <skills-list :skills="filteredSkillsList" />
    </div>
  </div>
</template>

<!--suppress JSUnusedGlobalSymbols -->
<script>
import { mapActions, mapState } from 'vuex'
import FuzzySearchBox from '../components/FuzzySearchBox'
import SkillsList from '../components/SkillsList'
import store from '../store'

export default {
  store,
  components: {
    SkillsList,
    FuzzySearchBox,
  },
  computed: {
    ...mapState(['isLoading', 'skills', 'filteredSkillsList']),
  },
  created() {
    this.fetchData({})
  },
  methods: {
    ...mapActions(['fetchData']),
  },
}
</script>

<style>
.container {
  margin: 10px;
  min-height: 100vh;
  display: flex;
}
</style>
