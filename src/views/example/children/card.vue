<template>
    <div class="card-page">
        <div class="container">
            <div class="item" ref="cardRef1">
                <div class="light" ref="cardLightRef1" v-if="isShowLight1"></div>
            </div>
            <div class="item" ref="cardRef2">
                <div class="light" ref="cardLightRef2" v-if="isShowLight2"></div>
            </div>
            <div class="item" ref="cardRef3">
                <div class="light" ref="cardLightRef3" v-if="isShowLight3"></div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useLightCard } from '../hooks/use-light-card';
const { cardRef: cardRef1, cardLightRef: cardLightRef1, isShowLight: isShowLight1 } = useLightCard();
const { cardRef: cardRef2, cardLightRef: cardLightRef2, isShowLight: isShowLight2 } = useLightCard();
const { cardRef: cardRef3, cardLightRef: cardLightRef3, isShowLight: isShowLight3 } = useLightCard();

</script>

<style scoped lang="less">
.card-page {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    background-color: black;

    .container {
        display: flex;
        gap: 1rem;

        .item {
            width: 200px;
            height: 200px;
            position: relative;
            background-color: #1c1c1f;
            border: 1px solid rgba(255, 255, 255, 0.1);

            .light {
                width: 100px;
                height: 100px;
                background-color: var(--theme-relative-color);
                position: absolute;
                filter: blur(40px); // 滤镜
            }

            &:last-child {
                .light {
                    background-color: var(--theme-color);
                }
            }
        }
    }
}
</style>