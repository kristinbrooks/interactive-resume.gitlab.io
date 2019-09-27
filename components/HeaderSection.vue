<template>
  <div class="header-section">
    <h1>{{ headerName }}</h1>
    <h3>{{ headerContact }}</h3>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      headerName: 'headerName',
      headerContact: 'headerContact',
    }),
  },
}
</script>

<style>
.header-section {
  background-color: #a7a7a7;
  border-bottom: 2px solid;
  text-align: center;
}
</style>
