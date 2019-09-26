<template>
  <b-row>
    <b-col class="item-id" cols="2">{{ item.id }}</b-col>
    <b-col>{{ item.desc }}</b-col>
  </b-row>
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
