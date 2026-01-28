<template>
  <view class="splash-container">
    <image 
      src="/static/heropage.png" 
      class="splash-image"
      mode="aspectFit"
    ></image>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  setTimeout(() => {
    uni.redirectTo({
      url: '/pages/login/login'
    })
  }, 2500)
})
</script>

<style lang="scss" scoped>
.splash-container {
  width: 100%;
  height: 100vh;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.splash-image {
  width: 100%;
  height: 100%;
}
</style>
