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
        { value: 'alphabetical_asc', text: 'Alpha Asc' },
        { value: 'alphabetical_desc', text: 'Alpha Desc' },
        { value: 'start_asc', text: 'Start Asc' },
        { value: 'start_desc', text: 'Start Desc' },
        { value: 'end_asc', text: 'End Asc' },
        { value: 'end_desc', text: 'End Desc' },
      ],
    }
  },
  computed: {
    ...mapState(['lists', 'items', 'filteredItemIds', 'searchText']),
    list(state) {
      return state.lists.byId[this.listId]
    },
    itemIds(state) {
      let filteredItemIds
      if (state.searchText === '') {
        filteredItemIds = this.list.itemIds
      } else {
        filteredItemIds = R.filter(
          (id) => R.includes(id, state.filteredItemIds),
          this.list.itemIds
        )
      }

      return sortedItemIds(this.sortBy, state.items, filteredItemIds)
    },
  },
}
</script>
