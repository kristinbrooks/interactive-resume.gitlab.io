<template>
  <div>
    <h2>Items</h2>
    <ul class="item-list">
      <SkillLineItem
        v-for="skill in skills"
        :key="skill.id"
        :skill="skill"
      ></SkillLineItem>
    </ul>
  </div>
</template>

<script>
import SkillLineItem from './SkillLineItem'
export default {
  components: {
    SkillLineItem
  },
  props: {
    skills: {
      type: Array,
      required: true
    }
  }
}
</script>

<style>
.item-list {
  list-style: none;
  padding-left: unset;
}
</style>
