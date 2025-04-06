import Vue from 'vue'
import App from './App.vue'
import './plugins/echarts' // 引入echarts插件
import './plugins/vue-echarts' // 引入vue-echarts组件
import './plugins/element-ui' // 引入element-ui组件库
import 'reset-css' // 清除默认样式
import './main.css' // 引入全局样式文件

new Vue({
  render: h => h(App),
}).$mount('#app')
