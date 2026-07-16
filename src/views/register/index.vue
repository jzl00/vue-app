<template>
  <div class="box">
    <van-nav-bar style="background-color: #f66;color: white;" title="注册">
      <template #left>
        <p @click="$router.back()"> <van-icon name="arrow-left" /> <span>返回</span> </p>
      </template>
    </van-nav-bar>

    <router-view></router-view>
  </div>
</template>
<style></style>
