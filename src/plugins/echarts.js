import Vue from 'vue'
// 1.引入echarts
import * as echarts from 'echarts';
// 2.给所有组件全局注入echarts
Vue.prototype.$echarts = echarts;