<template>
  <li>
    <span class="item-id">{{ skill.id }}</span>
    : {{ skill.desc }}
  </li>
</template>

<script>
export default {
  props: {
    skill: {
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
