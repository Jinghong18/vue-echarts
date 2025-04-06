<template>
  <div class="liquid-fill">
    <el-card shadow="hover">
      <template #header>订单同比增长</template>
      <template>
        <v-chart :option="option"></v-chart>
      </template>
    </el-card>
  </div>
</template>

<script>
import "echarts-liquidfill"
import { getReportData } from "@/api/index"
export default {
  data() {
    return {
      option: {}
    }
  },
  methods: {
    renderChart(data) {
      this.option = {
        series: {
          type: 'liquidFill',
          data: [data],
          radius: '70%',
          color: ["green"],
          amplitude: "4%",
          outline: {
            borderDistance: 2,
            itemStyle: {
              borderWidth: 2,
            }
          }
        }
      }
    }
  },
  async mounted() {
    const res = await getReportData()
    const data = (+ res.salesGrowLastDay / 100).toFixed(2)
    this.renderChart(data)
  }
}
</script>

<style lang="scss" scoped>
.el-card {
    height: 280px;

    ::v-deep .el-card__body {
      height: 227px;
      padding: 0;
    }

    .el-card__header {
      font-weight: 600;
    }
  }
</style>