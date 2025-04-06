<template>
  <div class="map">
    <div class="left">
      <BmapScatter></BmapScatter>
    </div>
    <div class="right">
      <LiquidFill></LiquidFill>
      <WordCloud></WordCloud>
    </div>
  </div>
</template>

<script>
import BmapScatter from './BmapScatter.vue'
import LiquidFill from './LiquidFill.vue'
import WordCloud from './WordCloud.vue'
export default {
  components: {
    BmapScatter,
    LiquidFill,
    WordCloud
  }
}
</script>

<style lang="scss">
.map {
  display: flex;
  margin-top: 20px;
  gap: 20px;
  justify-content: space-between;

  .left {
    flex: 0 0 80%;
    height: 600px;
    position: relative;
  }

  .right {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  
}

</style>