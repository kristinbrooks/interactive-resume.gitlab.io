<template>
  <li>
    <span class="item-id">{{ item.id }}</span>
    : {{ item.desc }}
  </li>
</template>

<script>
export default {
  props: {
    item: {
      type: Object,
      required: true,
    },
  },
}
</script>

<style>
.item-id {
  font-weight: bold;
}
</style>
