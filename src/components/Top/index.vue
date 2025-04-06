<template>
    <div>
        <!-- 顶部组件的入口 -->
        <el-row :gutter="20">
            <el-col :span="6">
                <el-card shadow="hover">
                    <TotalSale :reportData="reportData" />
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card shadow="hover">
                    <TotalOrder :reportData="reportData" />
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card shadow="hover">
                    <TodayUser :reportData="reportData" />
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card shadow="hover">
                    <TotalUser :reportData="reportData" />
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import TotalSale from './TotalSale.vue';
import TotalOrder from './TotalOrder.vue';
import TodayUser from './TodayUser.vue';
import TotalUser from './TotalUser.vue';
import { getReportData } from '@/api/index'
export default {
    components: {
        TotalSale,
        TotalOrder,
        TodayUser,
        TotalUser
    },
    data() {
        return {
            reportData: {}
        }
    },
    async mounted() {
        const res = await getReportData()
        this.reportData = res
    }
}
</script>

<style lang="scss">

span {
    font-size: 14px !important;
    color: #464545;

    &.css-1 {
        margin-left: 8px;
        font-weight: 550;
    }

    &.increase {
        display: inline-block;
        width: 0;
        margin-left: 10px;
        height: 0;
        border-width: 4px;
        border-color: transparent transparent green transparent;
        border-style: solid;
        transform: translateY(-50%);
    }

    &.decrease {
        display: inline-block;
        width: 0;
        height: 0;
        margin-left: 10px;
        border-width: 4px;
        border-style: solid;
        border-color: red transparent transparent transparent;
    }

}
</style>