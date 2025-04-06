<template>
  <div>
    <common-card title="累计销售额" :value="reportData.salesToday">
      <!-- 这里应该向卡片内部传递两个插槽 -->
      <template #default>
        <div class="chart">
          <div>
            <span>日同比</span>
            <span class="css-1">{{ reportData.salesGrowLastDay }}%</span>
            <span :class="reportData.salesGrowLastDay > 0? 'increase' : 'decrease'"></span>
          </div>
          <div>
            <span>月同比</span>
            <span class="css-1">{{ reportData.saleSGrowLastMonth }}%</span>
            <span :class="reportData.saleSGrowLastMonth > 0? 'increase' : 'decrease'"></span>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="footer">
          <span>昨日销售额</span>
          <span class="css-1">￥{{ reportData.salesLastDay }}</span>
        </div>
      </template>
    </common-card>
  </div>
</template>

<script>
import CommonCardMixin from "@/mixins/common-card"

export default {
  mixins: [CommonCardMixin],
}
</script>

<style lang="scss" scoped>
.chart {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}

</style>