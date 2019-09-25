<template>
  <div class="container">
    <div v-if="error !== ''" class="error">
      <h1>{{ error }}</h1>
    </div>
    <div>
      <Header />
      <FuzzySearchBox />
      <ItemLists />
    </div>
  </div>
</template>

<!--suppress JSUnusedGlobalSymbols -->
<script>
import { mapActions, mapState } from 'vuex'
import FuzzySearchBox from '../components/FuzzySearchBox'
import Header from '../components/Header'
import ItemLists from '../components/ItemLists'
import store from '../store'

export default {
  store,
  components: {
    Header,
    ItemLists,
    FuzzySearchBox,
  },
  computed: {
    ...mapState(['error', 'isLoading', 'itemLists']),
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
