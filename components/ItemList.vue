<template>
  <div>
    <ul class="item-list">
      <ItemLineItem
        v-for="item in items"
        :key="item.id"
        :item="item"
      ></ItemLineItem>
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
    items: {
      type: Array,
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
