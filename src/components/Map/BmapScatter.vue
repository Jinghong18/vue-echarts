<template>
  <div class="chart-container">
    <v-chart :option="chartOptions"></v-chart>
  </div>
</template>

<script>
import 'echarts/extension/bmap/bmap'
import { getMapData } from '@/api/index'
import loadMap from '@/utils/loadMap'
export default {
  data() {
    return {
      chartOptions: {},
      mapData: {}
    }
  },
  methods: {
    renderChart(data) {
      this.chartOptions = {
        bmap: {
          key: "RJ0uV3z3TSyeyivXyu15jBvgY6KJWOtn",
          center: [108.9398, 34.2617],
          zoom: 5,
          roam: true,
          mapStyle: {
            styleJson: [{
              "featureType": "land",
              "elementType": "geometry",
              "stylers": {
                "color": "#fffff9ff"
              }
            }, {
              "featureType": "water",
              "elementType": "geometry",
              "stylers": {
                "color": "#69b0acff"
              }
            }, {
              "featureType": "highway",
              "elementType": "geometry.fill",
              "stylers": {
                "color": "#b5caa0ff"
              }
            }, {
              "featureType": "highway",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#94ad79ff"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "geometry.fill",
              "stylers": {
                "color": "#b5caa0ff"
              }
            }, {
              "featureType": "arterial",
              "elementType": "geometry.fill",
              "stylers": {
                "color": "#d4e2c6ff"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "geometry.fill",
              "stylers": {
                "color": "#d4e2c6ff"
              }
            }, {
              "featureType": "provincialway",
              "elementType": "geometry.fill",
              "stylers": {
                "color": "#d4e2c6ff"
              }
            }, {
              "featureType": "provincialway",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#b5caa0ff"
              }
            }, {
              "featureType": "tertiaryway",
              "elementType": "geometry.fill",
              "stylers": {
                "color": "#ffffffff"
              }
            }, {
              "featureType": "tertiaryway",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#b5caa0ff"
              }
            }, {
              "featureType": "fourlevelway",
              "elementType": "geometry.fill",
              "stylers": {
                "color": "#ffffffff"
              }
            }, {
              "featureType": "fourlevelway",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#b5caa0ff"
              }
            }, {
              "featureType": "subway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "railway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "highwaysign",
              "elementType": "labels",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "highwaysign",
              "elementType": "labels.icon",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "nationalwaysign",
              "elementType": "labels",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "nationalwaysign",
              "elementType": "labels.icon",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "provincialwaysign",
              "elementType": "labels",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "provincialwaysign",
              "elementType": "labels.icon",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "tertiarywaysign",
              "elementType": "labels",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "tertiarywaysign",
              "elementType": "labels.icon",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "subwaylabel",
              "elementType": "labels",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "subwaylabel",
              "elementType": "labels.icon",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#94ad79ff"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#b5caa0ff"
              }
            }, {
              "featureType": "arterial",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#b5caa0ff"
              }
            }, {
              "featureType": "highway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "highway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "highway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "highway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "highway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "highway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "highway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "highway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "highway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "highway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "highway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "highway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "nationalway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "nationalway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "nationalway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "nationalway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "nationalway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "provincialway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "8,9",
                "level": "8"
              }
            }, {
              "featureType": "provincialway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "8,9",
                "level": "9"
              }
            }, {
              "featureType": "provincialway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "8,9",
                "level": "8"
              }
            }, {
              "featureType": "provincialway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "8,9",
                "level": "9"
              }
            }, {
              "featureType": "provincialway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "8,9",
                "level": "8"
              }
            }, {
              "featureType": "provincialway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "8,9",
                "level": "9"
              }
            }, {
              "featureType": "cityhighway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "cityhighway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "cityhighway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "cityhighway",
              "stylers": {
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "geometry",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "6"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "7"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "8"
              }
            }, {
              "featureType": "cityhighway",
              "elementType": "labels",
              "stylers": {
                "visibility": "off",
                "curZoomRegionId": "0",
                "curZoomRegion": "6,9",
                "level": "9"
              }
            }, {
              "featureType": "entertainment",
              "elementType": "geometry",
              "stylers": {
                "color": "#e4f0d7ff"
              }
            }, {
              "featureType": "manmade",
              "elementType": "geometry",
              "stylers": {
                "color": "#effcf0ff"
              }
            }, {
              "featureType": "education",
              "elementType": "geometry",
              "stylers": {
                "color": "#e3f7e4ff"
              }
            }, {
              "featureType": "building",
              "elementType": "geometry.stroke",
              "stylers": {
                "color": "#a1cfa4ff"
              }
            }, {
              "featureType": "poilabel",
              "elementType": "labels",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "poilabel",
              "elementType": "labels.icon",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "education",
              "elementType": "labels.text.fill",
              "stylers": {
                "color": "#7a7a7aff"
              }
            }, {
              "featureType": "education",
              "elementType": "labels.text.stroke",
              "stylers": {
                "color": "#ffffffff"
              }
            }, {
              "featureType": "education",
              "elementType": "labels.text",
              "stylers": {
                "fontsize": 26
              }
            }, {
              "featureType": "manmade",
              "elementType": "labels.text.fill",
              "stylers": {
                "color": "#afafafff"
              }
            }, {
              "featureType": "manmade",
              "elementType": "labels.text",
              "stylers": {
                "fontsize": 26
              }
            }, {
              "featureType": "scenicspotslabel",
              "elementType": "labels.text.fill",
              "stylers": {
                "color": "#376b6dff"
              }
            }, {
              "featureType": "scenicspots",
              "elementType": "labels",
              "stylers": {
                "visibility": "off"
              }
            }, {
              "featureType": "scenicspotslabel",
              "elementType": "labels",
              "stylers": {
                "visibility": "on"
              }
            }, {
              "featureType": "scenicspotslabel",
              "elementType": "labels.text.stroke",
              "stylers": {
                "color": "#ffffffff",
                "weight": 4
              }
            }, {
              "featureType": "country",
              "elementType": "labels.text.fill",
              "stylers": {
                "color": "#376b6dff"
              }
            }, {
              "featureType": "country",
              "elementType": "labels.text.stroke",
              "stylers": {
                "color": "#ffffffff",
                "weight": 3
              }
            }, {
              "featureType": "water",
              "elementType": "labels.text.fill",
              "stylers": {
                "color": "#ffffffff"
              }
            }, {
              "featureType": "water",
              "elementType": "labels.text.stroke",
              "stylers": {
                "color": "#ffffff00"
              }
            }, {
              "featureType": "water",
              "elementType": "labels.text",
              "stylers": {
                "fontsize": 24
              }
            }]
          }
        },
        title: {
          text: "餐饮网点地图",
          left: "center",
          top: 20,
        },
        tooltip: {
          formatter: function (params) {
            return params.seriesName + "<br/>" + params.marker + params.data.name + ":" + params.data.value[2]
          }
        },
        series: [{
          name: "外卖点",
          type: "scatter",
          coordinateSystem: "bmap",
          data,
          symbolSize(val) {
            return val[2] / 10
          },
          itemStyle: {
            color: "#8AB2A6"
          }
        },
      {
        name: "外卖点",
        type: "effectScatter",
        coordinateSystem: "bmap",
        data: data.sort((a, b) => b.value[2] - a.value[2]).slice(0, 10),
        symbolSize(val) {
          return val[2] / 10
        },
        itemStyle: {
          color: "#8AB2A6"
        },
        rippleEffect: {
          brushType: "stroke"
        },
        tooltip: {
          formatter: function (params) {
            return params.data.name + "销售额:" + params.data.value[2]
          }
        }
      }]
      }
    },
    converData(city, geodata) {
      const res = []
      city.forEach(item => {
        const geoCoord = geodata[item.name]
        if (geoCoord) {
          res.push({
            name: item.name,
            value: [...geoCoord, item.value]
          })
        }
      })
      return res
    }
  },
   mounted() {
    loadMap("RJ0uV3z3TSyeyivXyu15jBvgY6KJWOtn").then(async (BMap) => {
      const res = await getMapData()
      // 后端返回的数据结构并不是前端立马可用的，需要自己调整
      this.mapData = this.converData(res.city, res.geodata)
      // console.log(this.mapData, 'this.mapData')
      this.renderChart(this.mapData)
    })
  }
}
</script>

<style lang="scss" scoped>
.chart-container {
  height: 100%;
}
</style>