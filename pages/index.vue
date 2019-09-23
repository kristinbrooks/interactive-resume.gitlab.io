<template>
  <div class="container">
    <div v-if="error !== ''" class="error">
      <h1>{{ error }}</h1>
    </div>
    <div>
      <h1>Skills</h1>
      <h2>Items</h2>
      <FuzzySearchBox />
      <ItemList :skills="displayedSkills" />
    </div>
  </div>
</template>

<!--suppress JSUnusedGlobalSymbols -->
<script>
import { mapActions, mapGetters, mapState } from 'vuex'
import FuzzySearchBox from '../components/FuzzySearchBox'
import ItemList from '../components/ItemList'
import store from '../store'

export default {
  store,
  components: {
    ItemList,
    FuzzySearchBox,
  },
  computed: {
    ...mapState(['error', 'isLoading']),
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
