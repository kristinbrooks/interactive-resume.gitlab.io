<template>
  <div class="container">
    <div v-if="error !== ''" class="error">
      <h1>{{ error }}</h1>
    </div>
    <div>
      <Header />
      <FuzzySearchBox />
      <h2>Skills</h2>
      <ItemList :items="displayedSkills" />
      <h2>Jobs</h2>
      <ItemList :items="displayedJobs" />
    </div>
  </div>
</template>

<!--suppress JSUnusedGlobalSymbols -->
<script>
import { mapActions, mapGetters, mapState } from 'vuex'
import FuzzySearchBox from '../components/FuzzySearchBox'
import Header from '../components/Header'
import ItemList from '../components/ItemList'
import store from '../store'

export default {
  store,
  components: {
    Header,
    ItemList,
    FuzzySearchBox,
  },
  computed: {
    ...mapState(['error', 'isLoading']),
    ...mapGetters(['displayedJobs', 'displayedSkills']),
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
.error {
  background-color: darkred;
  color: white;
}

.container {
  margin: 10px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
