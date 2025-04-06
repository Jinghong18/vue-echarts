<template>
  <div>
    <common-card title="累积订单额" :value="reportData.orderToday">
      <template #default>
        <v-chart :option="chartOptions"></v-chart>
      </template>
      <template #footer>
        <div class="footer">
          <span>昨日销售额</span>
          <span class="css-1">￥{{ reportData.orderLastDay }}</span>
        </div>
      </template>
    </common-card>
  </div>
</template>

<script>
import CommonCardMixin from "@/mixins/common-card"
export default {
  mixins: [CommonCardMixin],
  data() {
    return {
      chartOptions: {},
    }
  },
  methods: {
    renderChart(data) {
      this.chartOptions = {
        xAxis: {
          type: 'category',
          show: false,
          boundaryGap: false,
        },
        yAxis: {
          type: 'value',
          show: false,
        },
        grid: {
          left: 0,
          right: 0,
          bottom: 0,
          top: 0
        },
        series: {
          type: 'line',
          smooth: true,
          data,
          areaStyle: {
            color: 'purple'
          },
          itemStyle: {
            opacity: 0
          },
          lineStyle: {
            width: 0
          }
        }
      }
    }
  },
  watch: {
    reportData(newVal) {
      this.renderChart(newVal.orderTrend);
    }
  },
}
</script>

<style lang="scss" scoped>

</style>