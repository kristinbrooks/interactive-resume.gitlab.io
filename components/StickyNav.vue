<template>
  <b-navbar sticky class="bg-dark py-0">
    <b-navbar-nav>
      <fuzzy-search-box />
    </b-navbar-nav>
    <b-navbar-nav class="ml-auto">
      <about-modal />
    </b-navbar-nav>
  </b-navbar>
</template>

<script>
import FuzzySearchBox from '../components/FuzzySearchBox'
import AboutModal from './AboutModal'

export default {
  components: {
    AboutModal,
    FuzzySearchBox,
  },
}
</script>
