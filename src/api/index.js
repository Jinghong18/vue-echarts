import request from './axios'

// 请求头部卡片数据的方法
export const getReportData = () => {
    return request.get('/reportdata')
}
// 请求第二栏组件数据的方法
export const getSaleData = () => {
    return request.get('/saledata')
}
// 请求第三栏组件数据的方法
export const getKeywordData = () => {
    return request.get('/keyworddata')
}
// 请求第三栏组件右边数据的方法
export const getCategoryData = () => {
    return request.get('/categorydata')
}
// 请求地图数据的方法
export const getMapData = () => {
    return request.get('/mapdata')
}