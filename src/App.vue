<template>
  <div class="app">
    <Top />
    <Second />
    <Third />
    <Map />
  </div>
</template>

<script>
import Top from '../src/components/Top'
import Second from '../src/components/Second'
import Third from '../src/components/Third'
import Map from '../src/components/Map'
export default {
  components: {
    Top,
    Second,
    Third,
    Map
  }
}
</script>

<style lang="scss" scoped>
.app {
  padding: 20px;
}
</style>