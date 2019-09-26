<template>
  <b-navbar sticky>
    <b-navbar-nav>
      <fuzzy-search-box />
    </b-navbar-nav>
  </b-navbar>
</template>

<script>
import FuzzySearchBox from '../components/FuzzySearchBox'

export default {
  components: {
    FuzzySearchBox,
  },
}
</script>
