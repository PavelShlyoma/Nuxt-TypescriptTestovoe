<template>
  <section class="transition">
    <h1 class="transition_title">тестовое задание</h1>
    <button class="transition_button">
      <NuxtLink class="transition_button--link" to="/catalog">В каталог</NuxtLink>
    </button>
  </section>
</template>

<style lang="scss" scoped>
.transition {
  @include flex-column;
  justify-content: center;
  min-height: 100vh;
}

.transition_title {
  font-size: size('fs-2xl');
  font-weight: weight('medium');
  line-height: 110%;
  color: color('black');
  @include mobile {
    font-size: size('fs-lg');
    max-width: 219px;
  }
}

.transition_button {
  margin-top: 40px;
  background-color: color('red');
  padding: 10px 28.5px;
  border: none;
}

.transition_button--link {
  color: color('white');
}
</style>
