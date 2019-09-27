<template>
  <div>
    <h2 class="list-name border-top border-bottom border-dark px-1">
      {{ listName }}
    </h2>
    <div class="pb-3">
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

<style>
.list-name {
  background-color: #cccccc;
}
</style>
