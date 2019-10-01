<template>
  <b-navbar-nav>
    <b-nav-form class="pl-2">
      <b-form-group>
        <b-form-checkbox-group
          id="skillLevelCheckboxes"
          v-model="selectedLevels"
          name="skillLevelCheckboxes"
          class="text-white"
        >
          <b-form-checkbox value="played">played</b-form-checkbox>
          <b-form-checkbox value="once">once</b-form-checkbox>
          <b-form-checkbox value="often">often</b-form-checkbox>
          <b-form-checkbox value="toolbox">toolbox</b-form-checkbox>
          <b-form-checkbox value="teach">teach</b-form-checkbox>
        </b-form-checkbox-group>
      </b-form-group>
    </b-nav-form>
  </b-navbar-nav>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState(['selectedLevels']),
  },
}
</script>
