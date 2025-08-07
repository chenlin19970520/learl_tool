<template>
    <div class="home-page">
        <div class="page-body">
            <div class="example-list">
                <div class="example-item" :class="activePath === item.path ? 'active' : ''" @click="getActivePath(item.path)"
                    v-for="(item) in exampleList" :key="item">
                    <router-link :to="`/example/${item.path}`">{{ item.meta?.name }}</router-link>
                </div>
            </div>

            <div class="child-box">
                <router-view />
            </div>
        </div>
    </div>

</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, type Router } from "vue-router";
import routerPage from "@/router";
// 获取children中的文件
const routes = routerPage.options.routes;
const route = useRoute();
const exampleList = ref(routes.find((route: Router) => {
    return route.name === 'example';
}).children);

const activePath = ref();

const getActivePath = (path: string) => {
    activePath.value = path;
}
onMounted(() => {
    getActivePath(route.path.split('/')[2])
})

</script>

<style lang="less" scoped>
.home-page {
    .page-body {
        margin: 8rem auto;
        width: 80%;
        height: 800px;
        border-radius: 6px;
        border: 1px solid var(--theme-border-color);
        display: flex;
        overflow: hidden;

        .example-list {
            width: 230px;
            border-right: 1px solid var(--theme-border-color);

            .example-item {
                a {
                    text-decoration: none;
                    width: calc(100% + .5rem);
                    height: 3rem;
                    line-height: 3rem;
                    display: block;
                    text-align: center;
                    color: var(--theme-text-color);
                    border-bottom: 1px solid var(--theme-border-color);
                    transition: transform 0.25s cubic-bezier(0.075, 0.82, 0.165, 1),
                        background-color 0.15s cubic-bezier(0.075, 0.82, 0.165, 1),
                        color 0.15s cubic-bezier(0.075, 0.82, 0.165, 1);
                    transform: translateX(-.5rem);
                }

                &:first-child {
                    a {
                        border-top-left-radius: 6px;
                    }
                }

                &.active {
                    a {
                        transform: translateX(0rem);
                        background-color: var(--theme-color);
                        color: white;
                        border-right: 4px solid var(--theme-relative-color);
                    }
                }

                &:hover {
                    a {
                        background-color: var(--theme-color);
                        color: white;
                        border-right: 4px solid var(--theme-relative-color);
                    }
                }


            }
        }
    }

    .child-box {
        // padding: 3rem;
        // box-sizing: border-box;
        width:100%;
        height: 100%;
    }
}
</style>