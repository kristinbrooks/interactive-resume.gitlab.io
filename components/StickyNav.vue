<template>
  <b-navbar sticky class="nav-section">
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

<style>
.nav-section {
  background-color: #707070;
}
</style>
