<template>
  <div>
    <h2>{{ listName }}</h2>
    <div class="item-list">
      <item-line-item
        v-for="item in itemList"
        :key="item.id"
        :item="item"
      ></item-line-item>
    </div>
  </div>
</template>

<script>
import ItemLineItem from './ItemLineItem'

export default {
  components: {
    ItemLineItem,
  },
  props: {
    itemList: {
      type: Array,
      required: true,
    },
    listName: {
      type: String,
      required: true,
    },
  },
}
</script>
