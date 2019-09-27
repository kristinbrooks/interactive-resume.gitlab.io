<template>
  <b-row class="item-row">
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
.item-row {
  padding-left: 5px;
  padding-right: 5px;
  padding-bottom: 3px;
  line-height: 1.4em;
}

.item-id {
  font-weight: bold;
}
</style>
