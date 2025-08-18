<template>
    <div class="fireworks-page">
        <canvas id="canvas" class="canvas"></canvas>
    </div>
</template>

<script setup lang="ts">
const url = 'https://juejin.cn/post/7149086876236775454'
</script>

<style lang="less" scoped>
.fireworks-page {
    height: 100%;
    width: 100%;
    padding: 2rem;
    box-sizing: border-box;
    background-color: black;
    .canvas {
        width: 100%;
        height: 100%;
    }
}
</style>