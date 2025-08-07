<template>
    <div class="lottery-container">
        <h1>抽奖页面</h1>
        <div class="grid">
            <div class="item" :class="{ active: activeIndex === 1 }">奖品1</div>
            <div class="item" :class="{ active: activeIndex === 2 }">奖品2</div>
            <div class="item" :class="{ active: activeIndex === 3 }">奖品3</div>
            <div class="item" :class="{ active: activeIndex === 4 }">起点4</div>
            <div class="item button" @click="startLottery">开始5</div>
            <div class="item" :class="{ active: activeIndex === 6 }">奖品6</div>
            <div class="item" :class="{ active: activeIndex === 7 }">奖品7</div>
            <div class="item" :class="{ active: activeIndex === 8 }">奖品8</div>
            <div class="item" :class="{ active: activeIndex === 9 }">奖品9</div>
        </div>
        <p v-if="result">抽奖结果：{{ result }}</p>
    </div>
</template>

<script setup name="lottery">
import { ref } from 'vue';

const activeIndex = ref(0);
const result = ref('');
const resultIndex = ref()
const positions = [4, 1, 2, 3, 6, 9, 8, 7]; // 运行顺序
const totalTime = 5000; // 5秒
const timePassed = ref(0)
let intervalId = null;
let currentStep = 0;
let speed = 500; // 初始慢速 (ms)

function startLottery() {
    if (intervalId) return;
    result.value = '';
    resultIndex.value = null;
    timePassed.value = 0;
    currentStep = 0;
    speed = 500;
    activeIndex.value = positions[0]; // 从4开始
    intervalId = setTimeout(run, speed);
    setTimeout(stopLottery, totalTime);
}

function run() {
    console.log(speed)
    currentStep = (currentStep + 1) % positions.length;
    if (resultIndex.value === activeIndex.value) {
        return
    }

    activeIndex.value = positions[currentStep];
    // 速度变化：前2秒慢到快，中间1秒快，后2秒快到慢
     timePassed.value += speed;
    if (timePassed.value < 2000) speed = Math.max(20, speed / 1.5); // 加速
    else if (timePassed.value > 3000) speed = Math.min(500, speed * 1.5); // 减速
    setTimeout(run, speed);

}

function stopLottery() {
    clearTimeout(intervalId);
    intervalId = null;
    // 随机停止在奖品位置 (排除5)
    const prizes = [1, 2, 3, 4, 6, 7, 8, 9];
    const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
    resultIndex.value = randomPrize;
    result.value = `奖品${randomPrize}`;
}
</script>

<style scoped>
.lottery-container {
    max-width: 600px;
    margin: 50px auto;
    text-align: center;
}

.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    max-width: 300px;
    margin: 0 auto;
}

.item {
    background: #f0f0f0;
    padding: 20px;
    text-align: center;
    border: 1px solid #ccc;
}

.active {
    background: #ffeb3b;
    border-color: #f00;
}

.button {
    background: #007bff;
    color: white;
    cursor: pointer;
    grid-column: 2;
    grid-row: 2;
}
</style>