<template>
  <b-navbar-nav>
    <b-nav-form class="pl-2">
      <b-form-group>
        <b-form-checkbox-group
          id="skillLevelCheckboxes"
          v-model="selectedSkillLevels"
          name="skillLevelCheckboxes"
          class="text-white"
        >
          <b-form-checkbox id="played" value="played">played</b-form-checkbox>
          <b-form-checkbox id="once" value="once">once</b-form-checkbox>
          <b-form-checkbox id="often" value="often">often</b-form-checkbox>
          <b-form-checkbox id="toolbox" value="toolbox">
            toolbox
          </b-form-checkbox>
          <b-form-checkbox id="teach" value="teach">teach</b-form-checkbox>
          <b-form-checkbox id="unspecified" value="unspecified">
            unspecified
          </b-form-checkbox>
        </b-form-checkbox-group>
      </b-form-group>
    </b-nav-form>
  </b-navbar-nav>
</template>

<script>
export default {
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
