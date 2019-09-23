<template>
  <div>
    <ul class="item-list">
      <ItemLineItem
        v-for="skill in skills"
        :key="skill.id"
        :skill="skill"
      ></ItemLineItem>
    </ul>
  </div>
</template>

<script>
import ItemLineItem from './ItemLineItem'

export default {
  components: {
    ItemLineItem,
  },
  props: {
    skills: {
      type: Array,
      required: true,
    },
  },
}
</script>

<style>
.item-list {
  list-style: none;
  padding-left: unset;
}
</style>
