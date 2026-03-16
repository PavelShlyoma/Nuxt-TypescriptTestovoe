<template>
  <div class="container content">
    <Header></Header>
    <slot></slot>
  </div>
  <Footer></Footer>
</template>

<style lang="scss" scoped>
.content {
  min-height: 100vh;
}
</style>
