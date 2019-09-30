<template>
  <b-row
    class="bg-secondary text-white border-top border-bottom border-dark px-1"
  >
    <b-col cols="6" lg="9" xl="10">
      <h2 class="d-inline pr-1">{{ list.name }}</h2>
    </b-col>
    <b-col class="text-right" cols="3" lg="1" align-v="middle" align-h="end">
      <h2>sort:</h2>
    </b-col>
    <b-col class="pl-0" cols="3" lg="2" xl="1" align-h="end">
      <b-form-select
        v-model="selected"
        class="d-inline"
        cols="2"
        :options="options"
      ></b-form-select>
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
  data() {
    return {
      selected: 'b',
      options: [
        { value: 'a', text: 'AAA' },
        { value: 'b', text: 'BBB' },
        { value: 'c', text: 'CCC' },
      ],
    }
  },
}
</script>
