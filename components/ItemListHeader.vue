<template>
  <div>
    <h2
      class="bg-secondary text-white border-top border-bottom border-dark px-1"
    >
      {{ list.name }}
    </h2>
  </div>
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
