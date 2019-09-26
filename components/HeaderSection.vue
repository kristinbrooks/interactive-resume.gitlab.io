<template>
  <div>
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
