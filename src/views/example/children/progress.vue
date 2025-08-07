<template>
    <div class="progress-container">
        <h1>进度条演示</h1>
        <div class="progress-bar" :style="{ width: progress + '%' }"></div>
        <p>当前进度：{{ progress }}%</p>
        <button @click="increaseProgress">增加进度</button>
    </div>
</template>

<script setup name="progress">
import { ref } from 'vue';

const progress = ref(0);

function increaseProgress() {
    if (progress.value < 100) {
        progress.value += 10;
    }
}
</script>

<style scoped>
.progress-container {
    max-width: 600px;
    margin: 50px auto;
    text-align: center;
}

.progress-bar {
    height: 20px;
    border-radius: 10px;
    position: relative;
    background: repeating-linear-gradient(135deg,
            #00bfff,
            #00bfff 10px,
            #9acee2 10px,
            #9acee2 20px);
    /* 斑马纹蓝色与绿色渐变 */
    transition: width 0.3s ease;
}

.progress-bar::after {
    content:"";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right,
            rgba(255, 255, 255, 0),
            rgba(255, 255, 255, 0.5));
}

button {
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    cursor: pointer;
}
</style>