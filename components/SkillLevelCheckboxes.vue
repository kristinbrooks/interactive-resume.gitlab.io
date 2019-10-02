<template>
  <b-navbar-nav>
    <b-navbar-nav>
      <b-nav-text class="pl-2 text-white">Skills Levels:</b-nav-text>
    </b-navbar-nav>
    <b-navbar-nav class="align-items-center pl-1">
      <b-badge id="level-info" pill variant="secondary">
        ?
      </b-badge>
      <b-popover
        target="level-info"
        triggers="hover"
        placement="bottom"
        title="Skill Levels:"
      >
        <div v-html="levelInfoContent" />
      </b-popover>
    </b-navbar-nav>
    <b-navbar-nav>
      <b-nav-form class="pl-2">
        <b-form-group>
          <b-form-checkbox-group
            id="skillLevelCheckboxes"
            v-model="selectedSkillLevels"
            class="text-white"
            :options="options"
            name="skillLevelCheckboxes"
          >
          </b-form-checkbox-group>
        </b-form-group>
      </b-nav-form>
    </b-navbar-nav>
  </b-navbar-nav>
</template>

<script>
import * as R from 'ramda'
import { allSkillLevels, skillLevelOptions } from '../util/skillLevels'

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
