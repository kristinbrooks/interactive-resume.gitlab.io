<template>
  <b-nav-item id="reset-to-defaults" @click="resetToDefaultsFlow">
    Reset
  </b-nav-item>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  methods: {
    ...mapActions(['resetToDefaultsFlow']),
  },
}
</script>
