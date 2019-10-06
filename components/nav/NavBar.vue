<template>
  <b-navbar class="px-1 py-0" sticky toggleable="sm" type="dark" variant="dark">
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

    <b-collapse id="nav-collapse" is-nav>
      <nav-fuzzy-search-box />
      <nav-contents-menu />
      <nav-skill-level-checkboxes />
      <nav-about-modal />
    </b-collapse>
  </b-navbar>
</template>

<script>
import NavFuzzySearchBox from './NavFuzzySearchBox'
import NavAboutModal from './NavAboutModal'
import NavContentsMenu from './NavContentsMenu'
import NavSkillLevelCheckboxes from './NavSkillLevelCheckboxes'

export default {
  components: {
    NavSkillLevelCheckboxes,
    NavAboutModal,
    NavContentsMenu,
    NavFuzzySearchBox,
  },
}
</script>
