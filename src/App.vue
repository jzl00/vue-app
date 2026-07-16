<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
// route    和     router
import { useUserStore } from '@/stores/user'
const user = useUserStore()
</script>

<template>
  <div class="container">


    <!-- <router-view></router-view> -->

    <router-view v-slot="{ Component }">
      <transition name="fade">
        <keep-alive include="Home">
          <component :is="Component" />
        </keep-alive>
      </transition>
    </router-view>

    <!-- 用来显示页脚 Footer 用的 -->
    <router-view name="footer"></router-view>

    <!-- 给用户提示用的 -->
    <div class="tip">
      请不要将屏幕横向使用
    </div>
  </div>
</template>

<style lang="scss">
html,
body,
#app,
.container {
  height: 100%;
}

html {
  /* 100vw  100vh */
  /*
    因为目前百分之 90 以上的 UI 设计图都是以 iPhone6,7,8 来进行设计的
    如果设计图是 iPhone6,7,8 为基础的设计图，那么我们应该是在为 100 / 375 * 100 = 26.66666666666vw
    如果设计图是 iPhone12pro 为基础的设计图，那么我们应该是在为 100 / 390 * 100 = 25.641vw
    如果设计图是 iPhone5 为基础的设计图，那么我们应该是在为 100 / 320 * 100 = 31.25vw
  */
  font-size: 26.6666666666vw;
}

body {
  /* 具体值要根据公司设计稿来决定你这里应该写多少，这里的值是设计稿中出现次数最多的字号 */
  font-size: 12px;
}

.container {
  display: flex;
  flex-direction: column;
}

.box {
  flex: 1;

  display: flex;
  flex-direction: column;
  overflow: auto;
}

.box .content {
  overflow: auto;
}

.box .header {
  height: 0.44rem;
  background-color: #f66;
  line-height: 0.44rem;
  text-align: center;
  color: white;
}

.footer {
  height: 0.5rem;
  border-top: 1px solid gray;
  display: flex;
}

.footer a {
  flex: 1;
  text-decoration: none;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin-top: 0.08rem;
  color: black;
  -webkit-tap-highlight-color: rgba(255, 255, 255, 0);
}

.footer a.router-link-active {
  color: #f66;
}

.tip {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  text-align: center;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  /* 默认的时候将其隐藏掉，只有宽度大于高度的时候才会显示 */
  display: none;
  /* 设置内容不能被选中 */
  user-select: none;
}

/* 监听屏幕是横向显示的时候 */
@media all and (orientation: landscape) {
  .tip {
    display: flex;
  }
}

@media all and (min-width: 960px) {
  html {
    font-size: 100px;
  }
}

.fade-enter-active {
  opacity: 0;
  transform: translateX(100%);
  transition: all 0.5s;
}

.fade-enter-to {
  opacity: 1;
  transform: translateX(0%);
}
</style>
