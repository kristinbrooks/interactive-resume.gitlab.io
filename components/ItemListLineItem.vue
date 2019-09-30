<template>
  <b-row class="bg-light px-1 pb-1">
    <b-col class="font-weight-bold" cols="3" md="2">{{ item.name }}</b-col>
    <b-col cols="2" md="1">
      <div v-html="item.start" />
      <div>{{ item.end }}</div>
    </b-col>
    <b-col class="text-justify" v-html="item.htmlDesc" />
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
