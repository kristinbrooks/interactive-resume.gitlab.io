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
  padding-bottom: 3px;
  line-height: 1.4em;
}

.item-id {
  margin-left: 5px;
  font-weight: bold;
}
</style>
