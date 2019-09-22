<template>
  <div class="container">
    <div>
      <h1>Skills</h1>
      <h2>Items</h2>
      <fuzzy-search-box />
      <items-list :skills="displayedSkills" />
    </div>
  </div>
</template>

<!--suppress JSUnusedGlobalSymbols -->
<script>
import { mapActions, mapGetters, mapState } from 'vuex'
import FuzzySearchBox from '../components/FuzzySearchBox'
import ItemsList from '../components/ItemsList'
import store from '../store'

export default {
  store,
  components: {
    ItemsList,
    FuzzySearchBox,
  },
  computed: {
    ...mapState(['isLoading']),
    ...mapGetters(['displayedSkills']),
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
