<template>
  <b-row class="bg-light px-1 pb-1">
    <b-col class="font-weight-bold" cols="4" md="2">{{ item.name }}</b-col>
    <b-col>{{ item.htmlDesc }}</b-col>
  </b-row>
</template>

<script>
import { mapState } from 'vuex'

export default {
  props: {
    itemId: {
      type: Number,
      required: true,
    },
  },
  computed: {
    ...mapState(['items']),
    item(state) {
      return state.items.byId[this.itemId]
    },
  },
}
</script>
