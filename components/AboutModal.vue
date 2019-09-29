<template>
  <b-nav-item>
    <b-button v-b-modal.about-modal class="py-0">About</b-button>
    <b-modal id="about-modal">
      <template v-slot:modal-title>
        <div v-html="aboutTitle" />
      </template>
      <div v-html="htmlAboutContent" />
    </b-modal>
  </b-nav-item>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState({
      aboutTitle: 'aboutTitle',
      htmlAboutContent: 'htmlAboutContent',
    }),
  },
}
</script>
