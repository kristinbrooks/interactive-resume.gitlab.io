<template>
  <div>
    <h2
      class="bg-secondary text-white border-top border-bottom border-dark px-1"
    >
      {{ list.name }}
    </h2>
    <div class="pb-3">
      <item-line-item
        v-for="itemId in itemIds"
        :key="itemId"
        :item-id="itemId"
      ></item-line-item>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import * as R from 'ramda'
import ItemLineItem from './ItemListLineItem'

export default {
  components: {
    ItemLineItem,
  },
  props: {
    listId: {
      type: Number,
      required: true,
    },
  },
  computed: {
    ...mapState(['lists', 'items', 'filteredItemIds', 'searchText']),
    list(state) {
      return state.lists.byId[this.listId]
    },
    itemIds(state) {
      if (state.searchText === '') {
        return this.list.itemIds
      } else {
        return R.filter(
          (id) => R.includes(id, state.filteredItemIds),
          this.list.itemIds
        )
      }
    },
  },
}
</script>
