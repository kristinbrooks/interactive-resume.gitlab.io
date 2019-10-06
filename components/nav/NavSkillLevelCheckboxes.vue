<template>
  <b-navbar-nav type="dark" variant="dark">
    <b-nav-item-dropdown text="Skill Levels">
      <b-dropdown-form>
        <b-form-group class="mb-0">
          <b-form-checkbox-group
            id="navSkillLevelCheckboxes"
            v-model="selectedSkillLevels"
            :options="options"
            name="navSkillLevelCheckboxes"
            stacked
          >
          </b-form-checkbox-group>
        </b-form-group>
        <b-badge id="level-info" pill>About skill levels</b-badge>
        <b-popover
          target="level-info"
          triggers="hover"
          placement="top"
          title="Skill Levels:"
        >
          <div v-html="levelInfoContent" />
        </b-popover>
      </b-dropdown-form>
    </b-nav-item-dropdown>
  </b-navbar-nav>
</template>

<script>
import * as R from 'ramda'
import { allSkillLevels, skillLevelOptions } from '../../util/skillLevels'

export default {
  data() {
    return {
      options: skillLevelOptions(),
    }
  },
  computed: {
    selectedSkillLevels: {
      get() {
        return this.$store.state.selectedSkillLevels
      },
      set(values) {
        this.$store.commit('UPDATE_SELECTED_SKILL_LEVELS', values)
      },
    },
    levelInfoContent: () => {
      return R.compose(
        R.join('\n'),
        R.map((line) => `<div class="small pb-1">${line}</div>`),
        R.map((pair) => {
          const val = `<span class="font-weight-bold">${pair[0]}:</span>`
          const text = `<span>${pair[1]}</span>`
          return `${val}: ${text}`
        }),
        R.toPairs
      )(allSkillLevels)
    },
  },
}
</script>
