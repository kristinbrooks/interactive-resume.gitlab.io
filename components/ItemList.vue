<template>
  <div>
    <item-list-header :list="list">
      <template v-slot:sort>
        <b-form-select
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

      if (this.sortBy === 'default') {
        return itemIds
      }

      // TODO: extract sorting logic to util function
      const byId = state.items.byId
      const nameSort = (itemIdA, itemIdB) =>
        byId[itemIdA].name.localeCompare(byId[itemIdB].name)
      const startSort = (itemIdA, itemIdB) => {
        const diff = byId[itemIdA].startMillis - byId[itemIdB].startMillis
        if (diff === 0) {
          return nameSort(itemIdA, itemIdB)
        }
        return diff
      }
      const endSort = (itemIdA, itemIdB) => {
        const diff = byId[itemIdA].endMillis - byId[itemIdB].endMillis
        if (diff === 0) {
          return nameSort(itemIdA, itemIdB)
        }
        return diff
      }
      let sortAlgorithm
      switch (this.sortBy) {
        case 'alphabetical':
          sortAlgorithm = nameSort
          break
        case 'start':
          sortAlgorithm = startSort
          break
        case 'end':
          sortAlgorithm = endSort
          break
        default:
          break
      }
      const sortedItemIds = R.sort(sortAlgorithm, itemIds)
      return sortedItemIds
    },
  },
}
</script>
