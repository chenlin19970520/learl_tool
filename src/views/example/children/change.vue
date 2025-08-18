<template>
    <div class="scroll-box">
        <div class="auto-box">
            <div class="body-box" :style="{
                transform: transform,
            }">
                <img class="body-img" src="/img/1.png" alt="">
                <canvas id="canvas" class="canvas"></canvas>
            </div>
        </div>
    </div>
    <div class="control-box">
        <div class="box-item">旋转角度：{{ rotateValue }}°</div>
        <div class="box-item">
            <div class="default-btn" @click="handleToRotate">旋转</div>
        </div>
        <div class="box-item">
            <div class="default-btn" @click="handleToScaleSmall">缩小</div>
        </div>
        <div class="box-item">放大倍率：{{ scale.toFixed(2) }}</div>
        <div class="box-item">
            <div class="default-btn" @click="handleToScaleBig">放大</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref,computed } from "vue";
const rotateValue = ref(0);
const scale = ref(1)

const transform = computed(() => {
    return `rotate(${rotateValue.value}deg) scale(${scale.value})`;
})
// 旋转
const handleToRotate = () => {
    rotateValue.value = (rotateValue.value + 90)%360;
    handleSetSize();
}
// 缩小
const handleToScaleSmall = () => {
    if(scale.value > 1) {
        scale.value -= 0.1;
    }
    handleSetSize();
}
// 放大
const handleToScaleBig = () => {
    if(scale.value < 10) {
        scale.value += 0.1;
    }
    handleSetSize();
}

// 设置auto-box大小
const handleSetSize = () => {
    const autoBox = document.querySelector('.auto-box');
    if(scale.value === 1 && rotateValue.value%180 === 0) {
        autoBox.style.width = 1000 + 'px';
        autoBox.style.height = 600 + 'px';
    }else{
        autoBox.style.width = 1000 * scale.value + 'px';
        autoBox.style.height = 1000 * scale.value + 'px';

    }
}

</script>

<style lang="less" scoped>
.scroll-box {
    width: 1000px;
    height: 600px;
    overflow: auto;

    .auto-box {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        .body-box {
            width: 1000px;
            height: 600px;
            position: relative;
            transform-origin: center center;

            .body-img {
                width: 100%;
                height: 100%;
                display: block;
                object-fit: contain;
            }

            .canvas {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 1;
            }
        }
    }
}

.control-box {
    width: 100%;
    height: 100px;
    display: flex;
    align-items: center;
    padding:1rem;
    box-sizing: border-box;
    gap: 1rem;
}
</style>