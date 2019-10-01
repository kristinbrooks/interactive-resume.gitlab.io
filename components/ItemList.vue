<template>
  <div>
    <item-list-header :list="list">
      <template v-slot:sort>
        <b-form-select
          :id="`sort-select-${list.id}`"
          v-model="sortBy"
          class="d-inline"
          cols="2"
          :options="sortByOptions"
        ></b-form-select>
      </template>
    </item-list-header>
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
import sortedItemIds from '../util/sortedItemIds'
import ItemLineItem from './ItemListLineItem'
import ItemListHeader from './ItemListHeader'

export default {
  components: {
    ItemListHeader,
    ItemLineItem,
  },
  props: {
    listId: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      sortBy: 'default',
      sortByOptions: [
        { value: 'default', text: 'Default' },
        { value: 'alphabetical', text: 'Alphabetical' },
        { value: 'start', text: 'Start Date' },
        { value: 'end', text: 'End Date' },
      ],
    }
  },
  computed: {
    ...mapState(['lists', 'items', 'filteredItemIds', 'searchText']),
    list(state) {
      return state.lists.byId[this.listId]
    },
    itemIds(state) {
      let itemIds
      if (state.searchText === '') {
        itemIds = this.list.itemIds
      } else {
        itemIds = R.filter(
          (id) => R.includes(id, state.filteredItemIds),
          this.list.itemIds
        )
      }

      return sortedItemIds(this.sortBy, state.items, itemIds)
    },
  },
}
</script>
