<script lang="ts" setup>

defineProps<{
  loading: boolean;
  error?: string | null;
}>()

defineEmits<{
  (e: "showMore"): void;
}>()

</script>

<template>
  <div v-if="loading" class="loading">
    Загрузка...
  </div>
  <div v-else class="button_show">
    <div v-if="error" class="button_error">
      <p class="button_error_text">Произошла ошибка, попробуйте позже</p>
      <button :disabled="loading" @click="$emit('showMore')" class="button_error--reset">Повторить</button>
    </div>
    <button :disabled="loading" @click="$emit('showMore')" v-else class="button_show--more">Показать еще</button>
  </div>
</template>тзь кгт

<style lang="scss" scoped>

.loading {
  font-size: size('fs-sm');
  font-weight: weight('regular');
  line-height: 20px;
  color: color('black');
  justify-self: center;
}

.button_show {
  @include flex-column;
  align-items: center;
}

.button_show--more {
  font-size: size('fs-sm');
  font-weight: weight('regular');
  line-height: 20px;
  padding: 10px 24px;
  background-color: color('white');
  color: color('black');
  border: 1px solid color('black');
}

.button_error {
  @include flex-column;
  align-items: center;
}

.button_error_text {
  font-size: size('fs-sm');
  font-weight: weight('regular');
  line-height: 20px;
  color: color('black');
  margin-bottom: 20px;
}

.button_error--reset {
  font-size: size('fs-sm');
  font-weight: weight('regular');
  line-height: 20px;
  padding: 10px 24px;
  background-color: color('white');
  color: color('black');
  border: 1px solid color('black');
}

</style>
