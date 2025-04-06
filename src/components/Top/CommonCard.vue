<template>
  <div class="common-card">
    <div class="title">{{ title }}</div>
    <div class="value">{{ value }}</div>
    <div class="chart">
      <slot name="default"></slot>
    </div>
    <div class="line"></div>
    <div class="footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script>
export default {
  props: ['title', 'value']
}
</script>

<style lang="scss" scoped>
.title {
  font-size: 12px;
  color: #777;
  letter-spacing: 1px;
}

.value {
  font-size: 24px;
  font-weight: 600;
  margin-top: 10px;
}

.chart {
  height: 50px;
  margin-top: 10px;
}

.line {
  margin-top: 18px;
  border-top: 1px solid #ddd;
}

.footer {
  margin-top: 10px;
}
</style>