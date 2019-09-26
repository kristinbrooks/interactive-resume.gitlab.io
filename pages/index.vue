<template>
  <b-container fluid class="top-container">
    <div v-if="error !== ''" class="error">
      <h1>{{ error }}</h1>
    </div>
    <div>
      <sticky-nav />
      <header-section />
      <item-lists />
    </div>
  </b-container>
</template>

<!--suppress JSUnusedGlobalSymbols -->
<script>
import { mapActions, mapState } from 'vuex'
import HeaderSection from '../components/HeaderSection'
import ItemLists from '../components/ItemLists'
import store from '../store'
import StickyNav from '../components/StickyNav'

export default {
  store,
  components: {
    StickyNav,
    HeaderSection,
    ItemLists,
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
.top-container {
  padding-left: 0;
}

.error {
  background-color: darkred;
  color: white;
}
</style>
