<template>
  <b-row
    class="bg-secondary text-white border-top border-bottom border-dark px-1"
    align-h="between"
  >
    <b-col cols="5" md="6">
      <h2 class="d-inline pr-1">{{ list.name }}</h2>
    </b-col>
    <b-col cols="6" md="4">
      <b-row align-h="center">
        <b-col class="text-right pr-1" align-h="end" align-v="middle" cols="5">
          <h2>sort:</h2>
        </b-col>
        <b-col class="pl-0" align-h="beginning" cols="5">
          <slot name="sort" />
        </b-col>
      </b-row>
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
