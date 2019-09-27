<template>
  <b-row class="bg-light px-1 pb-1">
    <b-col class="font-weight-bold" cols="4" md="2">{{ item.id }}</b-col>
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
