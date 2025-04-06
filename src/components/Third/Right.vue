<template>
  <div class="right">
    <el-card shadow="hover">
      <template #header>
        <div class="css-2">分类销售排行</div>
        <el-radio-group v-model="radio" @input="handleRadioChange">
          <el-radio-button label="品类"></el-radio-button>
          <el-radio-button label="商品"></el-radio-button>
        </el-radio-group>
      </template>
      <div class="pie-chart">
        <v-chart :option="option"></v-chart>
      </div>
    </el-card>
  </div>
</template>

<script>
import { color } from "echarts";
import { getCategoryData } from "../../api/index"
export default {
  data() {
    return {
      radio: "品类",
      option: {},
      categoryData: []
    }
  },
  methods: {
    handleRadioChange(val) {
      if (val === "品类") {
        this.renderChart(this.categoryData.data1)
      } else {
        this.renderChart(this.categoryData.data2)
      }
    },
    renderChart(data) {
      // 传入的data要有name属性才能显示legend
      data.map(item => {
        item.name = item.title + " | " + item.value
        return item
      })
      let sum;
      sum = data.reduce((pre, cur) => pre + cur.value, 0)
      this.option = {
        // title可以通过数组设置多个
        title: [{
          text: "品类分布",
          textStyle: {
            fontSize: 14,
            color: "#666"
          },
          top: 20,
          left: 20,
        },
      {
        text: "累计订单量",
        subtext: sum,    
        textStyle: {
          fontSize: 14,
          color: "#999"
        },
        x: '40%',
        y: '45%',
        textAlign: 'center',
        subtextStyle: {
          fontSize: 28,
          color: "#333"
        }
      }],
      legend: {
        left: "78%"
      },
      tooltip: {
        formatter: (params) => {
          const res = params.seriesName + "<br/>" + params.marker + params.data.title + "<br/>" + params.marker + "销售额：" + params.data.value
          return res
        }
      },
      series: {
        name: "品类分布",
        type: "pie",
        data,
        radius: ["45%", "60%"],
        center: ["42%", "50%"],
        itemStyle: {
          borderWidth: 8,
          borderColor: "#fff",
        },
        label: {
          show: true,
          formatter: (params) => {
            return params.data.title
          }
        }
      }
      }
    },
  },
  async mounted() {
    const data = await getCategoryData()
    this.categoryData = data
    this.renderChart(this.categoryData.data1)
  },
}
</script>

<style lang="scss" scoped>
.right {
  .el-card {
    height: 100%;
    ::v-deep .el-card__body {
      height: 518px;

      .pie-chart {
        height: 100%;
      }
    }
    ::v-deep .el-card__header {
      position: relative;
      .el-radio-group {
        position: absolute;
        top: 10%;
        right: 2%;
      }
    }
  }
}
</style>