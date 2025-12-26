<template>

  <NavBar />
  <div class="body">
    <RouterView />
  </div>


</template>

<script>
import { RouterView } from 'vue-router';
import { toRef } from 'vue';
import NavBar from './composant/NavBar.vue';


export default {
  components: { NavBar },
  data() {
    return {
      isActive: undefined,
      user: []
    }
  },
  provide() {
    return {
      isActive: toRef(this, "isActive"),
      user: toRef(this, "user")
    }
  }
}
</script>

<style>
body {
  margin: 0;
  padding: 0;
  background-color: lightgray;
}

.body {
  width: 90%;
  max-width: 1280px;
  margin: auto;
}
</style>