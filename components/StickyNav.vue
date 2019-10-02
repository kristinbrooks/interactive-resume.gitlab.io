<template>
  <b-navbar class="py-0" sticky type="dark" variant="dark">
    <fuzzy-search-box />
    <b-navbar-nav>
      <b-nav-text class="pl-2 text-white">Select Skills:</b-nav-text>
    </b-navbar-nav>
    <skill-level-checkboxes />
    <b-navbar-nav class="ml-auto">
      <about-modal />
    </b-navbar-nav>
  </b-navbar>
</template>

<script>
import FuzzySearchBox from '../components/FuzzySearchBox'
import AboutModal from './AboutModal'
import SkillLevelCheckboxes from './SkillLevelCheckboxes'

export default {
  components: {
    SkillLevelCheckboxes,
    AboutModal,
    FuzzySearchBox,
  },
}
</script>
