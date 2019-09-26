<template>
  <div>
    <item-list
      v-for="(itemList, listName) in displayedItemLists"
      :key="listName"
      :item-list="itemList"
      :list-name="listName"
    ></item-list>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ItemList from './ItemList'

export default {
  components: {
    ItemList,
  },
  computed: {
    ...mapGetters(['displayedItemLists']),
  },
}
</script>
