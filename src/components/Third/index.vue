<template>
  <div class="third">
    <Left />
    <Right />
  </div>
</template>

<script>
import Left from './Left'
import Right from './Right'
export default {
  components: {
    Left,
    Right
  }
}
</script>
<style lang="scss">
.third {
  display: flex;
  gap: 20px;
  margin-top: 20px;

  & > div {
    flex: 1;
  }
}
.css-2 {
  font-weight: 600;
}
</style>