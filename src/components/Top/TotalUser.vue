<template>
  <div>
    <common-card title="累计用户数" :value="reportData.totalUser">
      <template #default>
        <v-chart :option="chartOptions"></v-chart>
      </template>
      <template #footer>
        <div class="footer">
          <div>
            <span>日同比</span>
            <span class="css-1">{{ reportData.userGrowLastDay }}%</span>
            <span :class="reportData.userGrowLastDay > 0? 'increase' : 'decrease'"></span>
          </div>
          <div>
            <span>月同比</span>
            <span class="css-1">{{ reportData.userGrowLastMonth}}%</span>
            <span :class="reportData.userGrowLastMonth > 0? 'increase' : 'decrease'"></span>
          </div>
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
      chartOptions: {}
    }
  },
  methods: {
    renderChart(v1, v2) {
      this.chartOptions = {
        xAxis: {
          type: 'value',
          show: false
        },
        yAxis: {
          type: 'category',
          show: false,
        },
        grid: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        },
        series: [
          {
            type: 'bar',
            data: [v1],
            barWidth: 10,
            stack: 'total',
            itemStyle: {
              color: 'green'
            }
          },
          {
            type: 'bar',          
            data: [v2],
            barWidth: 10,
            stack: 'total',
            itemStyle: {
              color: '#ddd'
            }
          },
          {
            type: 'custom',
            renderItem: function (params, api) {
              // 找到绘制图形的位置
              const point = api.coord([api.value(0), 0]);

              return {
                type: 'group',
                children: [
                  {
                    type: 'path',
                    shape: {
                      d: 'M511.744 319.999l-383.744 383.744h767.488l-383.744-383.744z',
                      x: point[0] - 5,
                      y: 35,
                      width: 10,
                      height: 10,
                      layout: 'cover'
                    },
                    style: {
                      fill: 'green'
                    }
                  },
                  {
                    type: 'path',
                    shape: {
                      d: 'M889.696 320.8H158.848l365.504 365.536 365.344-365.536z',
                      x: point[0] - 5,
                      y: 5,
                      width: 10,
                      height: 10,
                      layout: 'cover'
                    },
                    style: {
                      fill: 'green'
                    }
                  }
                ]
              }
              
            },
            data: [v1]
          }
        ]
      }
    }
  },
  watch: {
    reportData(newVal) {
      this.renderChart(newVal.userLastMonth, newVal.userToday)
    }
  }
}
</script>

<style lang="scss" scoped>
.footer {
  display: flex;
  gap: 16px;
}
</style>