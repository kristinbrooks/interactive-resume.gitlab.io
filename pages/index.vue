<template>
  <div>
    <b-alert v-if="error !== ''" show variant="danger">
      {{ error }}
    </b-alert>
    <sticky-nav />
    <header-section />
    <item-lists />
  </div>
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
    ...mapState(['error', 'isLoading']),
  },
  created() {
    this.loadDataFlow({})
  },
  methods: {
    ...mapActions(['loadDataFlow']),
  },
}
</script>
