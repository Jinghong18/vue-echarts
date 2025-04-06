<template>
  <div>
    <common-card title="今日用户交易数" :value="reportData.userToday">
      <template #default>
        <v-chart :option="chartOptions"></v-chart>
      </template>
      <template #footer>
        <div class="footer">
          <span>退货率</span>
          <span class="css-1">{{ reportData.returnRate }}%</span>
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
          data: ["00:00", "03:00", "05:00", "07:00", "09:00", "11:00", "13:00", "15:00",
                "17:00", "19:00", "21:00", "23:00"],
          show: false,
        },
        yAxis: {
          type: 'value',
          show: false,
        },
        tooltip:{},
        grid: {
          left: 0,
          right: 0,
          bottom: 0,
          top: 0
        },
        series: {
          name: '实时交易量',
          type: 'bar',
          data,
          barWidth: '60%',
        }
      }
    }
  },
  watch: {
    reportData(newVal) {
      this.renderChart(newVal.orderUserTrend)
    }
  },
}
</script>

<style lang="scss" scoped>

</style>