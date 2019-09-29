<template>
  <b-navbar sticky class="bg-dark py-0">
    <b-navbar-nav>
      <fuzzy-search-box />
    </b-navbar-nav>
    <b-navbar-nav class="ml-auto">
      <b-nav-item>
        <b-button v-b-modal.about-modal class="py-0">About</b-button>
        <b-modal id="about-modal" title="About">
          <p>About this...</p>
        </b-modal>
      </b-nav-item>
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
