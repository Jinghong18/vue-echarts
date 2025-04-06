<template>
  <div class="liquid-fill">
    <el-card shadow="hover">
      <template #header>热门搜索</template>
      <template>
        <v-chart :option="option"></v-chart>
      </template>
    </el-card>
  </div>
</template>

<script>
import "echarts-wordcloud"
import { getKeywordData } from "@/api/index"
export default {
  data() {
    return {
      option: {}
    }
  },
  methods: {
    renderChart(data) {
      this.option = {
        tooltip: {},
        series: {
          type: "wordCloud",
          data,
          shape: "cardioid",
          center: ["50%", "30%"],
          width: "100%",
          height: "100%",
          emphasis: {
            focus: 'self',

            textStyle: {
              textShadowBlur: 5,
              textShadowColor: '#fff'
            }
          },
          textStyle: {
            // Color can be a callback function or a color string
            color: function () {
              // Random color
              return 'rgb(' + [
                Math.round(Math.random() * 160),
                Math.round(Math.random() * 160),
                Math.round(Math.random() * 160)
              ].join(',') + ')';
            }
          },
        }
      }
    }
  },
  async mounted() {
    let res = await getKeywordData()
    let data = res.slice(0, 6).map(item => {
      return { name: item.keyWord, value: item.totalSearch }
    })
    console.log(data, "data")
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