<template>
  <b-navbar class="py-0" sticky type="dark" variant="dark">
    <fuzzy-search-box />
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
