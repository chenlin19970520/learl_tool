<template>
    <div class="waterfall-box" >
        <div class="waterfall-item"
            :style="{ height: item.itemHeight + 'px', backgroundColor: item.backgroundColor, transform: `translate(${item.left}px, ${item.top}px)` }"
            v-for="(item, index) in showWaterfallList">
            {{ item.name }}
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
interface waterfallItem {
    id: number;
    name: string;
    itemHeight: number;
    backgroundColor: string;
}
interface showWaterfallItem extends waterfallItem {
    top: number;
    left: number;
}

interface waterfallPointItem {
    top: number;
    left: number;
    height: number;
}


const waterfallList = ref<waterfallItem[]>([])
const showWaterfallList = ref<showWaterfallItem[]>([])

const waterfallColumn = ref(3);
const waterfallPoint = ref<Array<waterfallPointItem[]>>([]);

// 模拟加载数据
const loadWaterfall = () => {
    const length = showWaterfallList.value.length;
    waterfallList.value = [];
    for (let i = 0; i < 20; i++) {
        waterfallList.value.push({
            id: length + i ,
            name: `Item ${length + i + 1}`,
            itemHeight: Math.random() * 200 + 100, // 随机高度,
            backgroundColor: `#${Math.floor(Math.random() * 16777215).toString(16)}`
        });
    }
}
// 创建初始位置信息
const initWaterfall = () => {
    waterfallPoint.value = new Array(waterfallColumn.value).fill(0).map(item => {
        return []
    })

}
// 获取最后一个元素
const getLastItem = (arr) => {
    return arr[arr.length - 1];
}

// 通过index计算当前元素的top和left
const getTopAndLeft = (item: waterfallItem, index: number): waterfallPointItem => {
    const startIndex = showWaterfallList.value.length + index;
    // 获取当前每列最后一个元素
    const column1 = getLastItem(waterfallPoint.value[0])
    const column2 = getLastItem(waterfallPoint.value[1])
    const column3 = getLastItem(waterfallPoint.value[2])
    if (startIndex < 3) {
        // 第一行不用计算高度
        const params = {
            top: 0,
            left: index * (300 + 16),// 宽度加间隔,
            height: item.itemHeight + 16, // 高度加间隔)
        }
        waterfallPoint.value[index].push(params)
        return params;
    } else {

        // 获取当前最短高度的列
        const currentIndex = column1.height > column2.height ? (column2.height > column3.height ? 2 : 1) : (column1.height > column3.height ? 2 : 0)
        const currentColumn = getLastItem(waterfallPoint.value[currentIndex]);
        const params = {
            top: currentColumn.height, // 高度加间隔
            left: currentIndex * (300 + 16),// 宽度加间隔,
            height: currentColumn.height + item.itemHeight + 16, // 高度加间隔
        }
        waterfallPoint.value[currentIndex].push(params)
        return params
    }
}

// 计算瀑布流
const calculateWaterfall = () => {
    showWaterfallList.value = showWaterfallList.value.concat(waterfallList.value.map((item, index) => {
        const params = getTopAndLeft(item, index)
        return {
            ...item,
            ...params,
        }
    }))

}



onMounted(()=>{
    initWaterfall();
    loadWaterfall();
    calculateWaterfall();
    document.querySelector('.waterfall-box')?.addEventListener('scroll', () => {
        const scrollTop = document.querySelector('.waterfall-box')?.scrollTop;
        const scrollHeight = document.querySelector('.waterfall-box')?.scrollHeight;
        const clientHeight = document.querySelector('.waterfall-box')?.clientHeight;
        if (scrollTop + clientHeight >= scrollHeight - 100) {
            loadWaterfall();
            calculateWaterfall();
        }
    })
})

</script>

<style lang="less" scoped>
.waterfall-box {
    position: relative;
    padding: 1rem;
    box-sizing: border-box;
    overflow: auto;
    width: 100%;
    height: 100%;

    .waterfall-item {
        position: absolute;
        top: 1rem;
        left: 1rem;

        width: 300px;
        height: auto;
    }
}
</style>