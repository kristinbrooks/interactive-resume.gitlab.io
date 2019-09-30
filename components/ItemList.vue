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
      sortBy: 'alphabetical',
      sortByOptions: [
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
