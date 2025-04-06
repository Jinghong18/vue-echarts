<template>
  <div class="second">
    <el-card shadow="hover">
      <template #header>
        <!-- 视图切换 -->
        <el-menu :default-active="activeIndex" mode="horizontal" @select="handleSelect">
          <el-menu-item index="1">销售额</el-menu-item>
          <el-menu-item index="2">访问量</el-menu-item>
        </el-menu>
        <div class="right">
          <!-- 时间切换 -->
          <el-radio-group v-model="time">
            <el-radio-button label="今日"></el-radio-button>
            <el-radio-button label="本周"></el-radio-button>
            <el-radio-button label="本月"></el-radio-button>
            <el-radio-button label="今年"></el-radio-button>
          </el-radio-group>
          <!-- 时间选择器 -->
          <el-date-picker v-model="pickerTime" type="datetimerange" :picker-options="pickerOptions" range-separator="至"
            start-placeholder="开始日期" end-placeholder="结束日期" align="right">
          </el-date-picker>
        </div>
      </template>
      <!-- 图表内容 -->
      <div class="content">
        <div class="left-chart">
          <v-chart :option="option" ></v-chart>
        </div>
        <div class="right-list">
          <div class="list-title">排行榜</div>
          <div v-for="item in rankData" :key="item.no" class="list-item">
            <span :class="item.no < 4 ? 'top-3' : ''">{{ item.no }}</span>
            <span>{{ item.title }}</span>
            <span>{{ item.sales }}</span>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { getSaleData } from '../../api/index'

export default {
  data() {
    return {
      saleData: {},
      rankData: {},
      option: {},
      activeIndex: '1',
      time: '今日',
      pickerTime: '',
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
    }
  },
  methods: {
    handleSelect(index) {
      this.activeIndex = index;
      if (this.activeIndex === '1') {
        this.renderChart(this.saleData.saleFulleYearAxis, this.saleData.saleFulleYear);
        this.rankData = this.saleData.saleRank;
      } else {
        this.renderChart(this.saleData.visitFullYeadAxis, this.saleData.visitFullYear);
        this.rankData = this.saleData.visitRank;
      }
    },
    renderChart(v1, v2) {
      this.option = {
        title: {
          text: '年度销售额',
          textStyle: {
            fontWeight: 600,
            fontSize: 14,
          }
        },
        xAxis: {
          type: 'category',
          axisTick: {
            alignWithLabel: true
          },
          data: v1,
        },
        yAxis: {
          type: 'value',
          splitLine: {
            lineStyle: {
              type: "dotted"
            }
          }
        },
        grid: {
          left: 40,
        },
        series: [{
          type: 'bar',
          data: v2,
          barWidth: '40%'
        }],
        color: 'skyblue',
      }
    }
  },
  async mounted() {
    const data = await getSaleData()
    this.saleData = data;
    this.handleSelect('1');
    this.rankData = this.saleData.saleRank;
  }
}
</script>

<style lang="scss" scoped>
.second {
  margin-top: 20px;
  position: relative;

  ::v-deep .el-card__header {
    padding: 0;
    border-bottom: none;
  }

  .el-menu {
    padding-left: 50px;
  }
  .right {
    position: absolute;
    top: 10px;
    right: 2%;

    .el-radio-group {
      margin-right: 20px;
    }
  }
  .content {
    display: flex;

    .left-chart {
      flex: 0 0 70%;
      height: 434px;
    }
    .right-list {
      flex: 1;

      .list-title {
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 10px;
      }
      .list-item {
        margin: 20px 0;
        display: flex;
        gap: 20px;

        span:nth-child(1) {
          width: 20px;
          height: 20px;
          border-radius: 10px;
          text-align: center;
          line-height: 20px;
        }
        span:nth-child(2) {
          flex: 1
        }
        
        .top-3 {
          background-color: #09b3f7;
          color: #fff;
        }
      }
    }
  }
}
</style>