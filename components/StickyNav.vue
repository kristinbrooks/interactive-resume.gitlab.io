<template>
  <b-navbar sticky class="bg-dark">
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
