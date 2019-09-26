<template>
  <div class="header-section">
    <h1>{{ headerName }}</h1>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      headerName: 'headerName',
    }),
  },
}
</script>

<style>
.header-section {
  background-color: #a7a7a7;
  border-bottom: 2px solid;
}

h1,
h2,
h3 {
  margin: 0;
  padding: 0;
}
</style>
