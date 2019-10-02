<template>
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
</template>

<script>
import { skillLevelOptions } from '../util/skillLevels'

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
  },
}
</script>
