<script lang="ts" setup>
import type {Product} from '~/models/Product'

defineProps<{
  product: Product
}>()

</script>

<template>
  <div class="product">
    <div>
      <nuxt-img class="product_button--add" src="icons/heart.png" alt="Add" width="24" height="24"/>
    </div>

    <img class="product_image" :src="product.image"/>
    <div class="product_item">
      <div class="product_price">{{ product.formattedPrice }}</div>
      <div class="product_price--discount"> {{ product.applyDiscount(50) }} x 2</div>
    </div>
    <div class="product_name">
      {{ product.name }}
    </div>
  </div>
</template>

<style lang="scss" scoped>

.product {
  @include flex-column;
  gap: 5px;
  width: calc(100% / 4);
  position: relative;
  margin-bottom: 40px;
}

.product_button--add {
  position: absolute;
  right: 50px;
  cursor: pointer;
}

.product_image {
  width: 290px;
  height: 180px;
}

.product_item {
  @include flex-center;
  gap: 10px;
  margin-top: 26px;
}

.product_price {
  font-weight: weight('medium');
  font-size: size('fs-base');
  line-height: 140%;
  color: color('black');
}

.product_price--discount {
  font-weight: weight('medium');
  font-size: size('fs-sm');
  letter-spacing: -5%;
  padding: 4px;
  background-color: color('black');
  color: color('white');
}

.product_name {
  font-weight: weight('regular');
  font-size: size('fs-md');
  color: color('black');
  line-height: 140%;
  max-width: 290px;
}

</style>
