<template>
  <div>
    <h2>{{ listName }}</h2>
    <ul class="item-list">
      <item-line-item
        v-for="item in itemList"
        :key="item.id"
        :item="item"
      ></item-line-item>
    </ul>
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

<style>
.item-list {
  list-style: none;
  padding-left: unset;
}
</style>
