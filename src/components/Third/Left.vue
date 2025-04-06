<template>
  <div class="left">
    <el-card>
      <template #header>
        <div class="css-2">关键词搜索</div>
      </template>
      <div class="main">
        <div class="charts">
          <div class="left-chart">
            <div class="title">搜索用户量</div>
            <div class="number">{{ searchUser }}</div>
            <v-chart :option="option1" class="chart"></v-chart>
          </div>
          <div class="right-chart">
            <div class="title">搜索量</div>
            <div class="number">{{ searchNumber }}</div>
            <v-chart :option="option2" class="chart"></v-chart>
          </div>
        </div>
        <div class="table">
          <el-table :data="tableData">
            <el-table-column prop="rank" label="排名" width="60">
            </el-table-column>
            <el-table-column prop="keyWord" label="关键词" align="center">
            </el-table-column>
            <el-table-column prop="totalSearch" label="总搜索量" align="center">
            </el-table-column>
            <el-table-column prop="totalUser" label="搜索用户数" align="center">
            </el-table-column>
          </el-table>
          <el-pagination background layout="prev, pager, next" 
            :total="totalData.length"
            :page-size="pageSize"
            @current-change="handlePageChange">
          </el-pagination>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { getKeywordData } from '../../api/index'
export default {
  data() {
    return {
      option1: {},
      option2: {},
      totalData: [],// 后端返回的20条数据
      tableData: [], // 用来渲染列表的6条数据
      currentPage: 1, // 当前页数
      pageSize: 6 // 每页显示的条数
    }
  },
  async mounted() {
    const data = await getKeywordData()
    this.totalData = data
    this.renderChart1(this.totalData.map(item => item.totalUser).slice(0, 10).reverse())
    this.renderChart2(this.totalData.map(item => item.totalSearch).slice(0, 10).reverse())
    this.tableData = this.totalData.slice(0, 6)
  },
  methods: {
    renderChart1(data) {
      this.option1 = {
        xAxis: {
          type: 'category',
          boundaryGap: false,
        },
        yAxis: {
          type: 'value',
          show: false
        },
        grid: {
          left: 0,
          right: 0,
          bottom: 0,
          top: 0,
        },
        series: {
          type: 'line',
          areaStyle: {
            color: 'skyblue'
          },
          data,
          itemStyle: {
            opacity: 0
          },
          smooth: true,
        }
      }
    },
    renderChart2(data) {
      this.option2 = {
        xAxis: {
          type: 'category',
          boundaryGap: false,
        },
        yAxis: {
          type: 'value',
          show: false
        },
        grid: {
          left: 0,
          right: 0,
          bottom: 0,
          top: 0,
        },
        series: {
          type: 'line',
          areaStyle: {
            color: 'skyblue'
          },
          data,
          itemStyle: {
            opacity: 0
          },
          smooth: true,
        }
      }
    },
    handlePageChange(page) {
      this.currentPage = page
      this.tableData = this.totalData.slice((this.currentPage - 1) * this.pageSize, this.currentPage * this.pageSize)
    },
  },
  computed: {
    searchUser() {
      // 将totalData中每一个数组元素的totalUser累加起来
      return this.totalData.reduce((acc, cur) => acc + cur.totalUser, 0)
    },
    searchNumber() {
      // 将totalData中每一个数组元素的totalNumber累加起来
      return this.totalData.reduce((acc, cur) => acc + cur.totalSearch, 0)
    }
  }
}
</script>

<style lang="scss" scoped>
.left {
  .main {
    padding: 20px;

    .charts {
      display: flex;
      gap: 20px;

      &>div {
        flex: 1;

        .title {
          font-size: 14px;
          color: #727171;
        }

        .number {
          font-size: 20px;
          font-weight: 600;
          margin-top: 10px;
        }

        .chart {
          height: 50px;
        }
      }
    }

    .table {
      .el-pagination {
        margin-top: 16px;
        display: flex;
        justify-content: flex-end;
      }
    }
  }
}
</style>