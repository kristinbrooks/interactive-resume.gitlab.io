<template>
  <b-row
    class="bg-secondary text-white border-top border-bottom border-dark px-1"
  >
    <b-col cols="6" lg="8" xl="9">
      <h2 class="d-inline pr-1">{{ list.name }}</h2>
    </b-col>
    <b-col class="text-right" cols="3" lg="1" align-v="middle" align-h="end">
      <h2>sort:</h2>
    </b-col>
    <b-col class="pl-0 pr-4" cols="3" lg="3" xl="2" align-h="end">
      <slot name="sort" />
    </b-col>
  </b-row>
</template>

<script>
export default {
  props: {
    list: {
      type: Object,
      required: true,
    },
  },
}
</script>
