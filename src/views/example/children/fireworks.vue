<template>
    <div class="fireworks-page">
        <canvas id="canvas" class="canvas"></canvas>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useFireWorks } from "../hooks/use-fireworks";
const url = 'https://juejin.cn/post/7149086876236775454';

const canvasRef = ref<HTMLCanvasElement | null>();
const canvasCtx = ref();




onMounted(() => {
    canvasRef.value = document.getElementById('canvas') as HTMLCanvasElement;
    const firePage = document.querySelector(".fireworks-page") as HTMLElement;
    if (canvasRef.value) {
        canvasRef.value.width = firePage.offsetWidth;
        canvasRef.value.height = firePage.offsetHeight;
        canvasCtx.value = canvasRef.value.getContext('2d');
        const { update } = useFireWorks(canvasRef.value, canvasCtx.value, {
            particleNumber: 100,
            fireworkNumber: 10
        });
        update();
    }
})

</script>

<style lang="less" scoped>
.fireworks-page {
    height: 100%;
    width: 100%;
    // padding: 2rem;
    box-sizing: border-box;
    background-color: black;

    .canvas {
        width: 100%;
        height: 100%;
    }
}
</style>