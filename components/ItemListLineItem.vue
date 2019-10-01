<template>
  <b-row class="bg-light px-1 pb-1">
    <b-col class="font-weight-bold" cols="3" md="2">
      <span>
        {{ item.name }}
      </span>
      <b-badge
        v-if="item.level"
        :id="`level-tooltip-target-${item.id}`"
        pill
        variant="secondary"
      >
        {{ item.level }}
      </b-badge>
      <b-tooltip
        v-if="item.level"
        :target="`level-tooltip-target-${item.id}`"
        triggers="hover"
      >
        {{ levelText }}
      </b-tooltip>
    </b-col>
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
    levelText() {
      // TODO: these should be constants and/or configurable via data
      let text
      switch (this.item.level) {
        case 'played':
          text = 'I have played around with it for fun'
          break
        case 'once':
          text = 'I have used it on a single job or project'
          break
        case 'often':
          text = 'I have used it on multiple jobs or projects'
          break
        case 'toolbox':
          text = "It's part of my toolbox; I use it daily"
          break
        case 'teach':
          text = 'I know it in depth, I could teach a workshop or class on it'
          break
        default:
          text = 'unknown level'
      }
      return `Experience Level "${this.item.level}": ${text}`
    },
  },
}
</script>
