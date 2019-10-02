<template>
  <b-navbar
    class="bg-secondary text-white border-top border-bottom border-dark px-1"
    align-h="between"
  >
    <b-navbar-nav>
      <h2 class="d-inline pr-1">{{ list.name }}</h2>
    </b-navbar-nav>
    <b-navbar-nav class="ml-auto">
      <h2 class="pr-1">sort:</h2>
      <slot name="sort" />
    </b-navbar-nav>
  </b-navbar>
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
