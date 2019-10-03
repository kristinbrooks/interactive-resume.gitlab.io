<template>
  <b-navbar class="py-0" sticky toggleable="lg" type="dark" variant="dark">
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

    <b-collapse id="nav-collapse" is-nav>
      <fuzzy-search-box />
      <skill-level-checkboxes />
      <b-navbar-nav class="ml-auto">
        <about-modal />
      </b-navbar-nav>
    </b-collapse>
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
