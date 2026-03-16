<script lang="ts" setup>
import {useProducts} from '~/composables/useProducts'
import ShowMoreButton from "~/components/ShowMoreButton.vue";

const {products, fetchProducts, currentPage, error} = useProducts()

const catalogLoading = ref(true)
const showMoreLoading = ref(false)

await fetchProducts({}).finally(() => catalogLoading.value = false)
const getShow = async () => {
  showMoreLoading.value = true

  await fetchProducts({page: currentPage.value + 1}).finally(() => {
    showMoreLoading.value = false
  });
}


</script>
<template>
  <section class="catalog">
    <div class="catalog-loader" v-if="catalogLoading"></div>
    <div v-else class="catalog_list">
      <div class="catalog_emplty" v-if="products.length === 0">Товары отсутсвуют</div>
      <div class="catalog_list_item" v-else>
        <h1 class="catalog_list_item_title">каталог</h1>
        <div class="catalog_list_item_products">
          <Product v-for="product in products" :key="product.id" :product="product"></Product>
        </div>
        <div class="catalog_list_item_button">
          <ShowMoreButton :error="error" :loading="showMoreLoading" @showMore="getShow"></ShowMoreButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>

.catalog {
  @include flex-center;
  min-height: 100vh;
}

.catalog_emplty {
  @include flex-column;
  justify-content: center;
  min-height: 100vh;
  font-size: size('fs-xl');
  font-weight: weight('medium');
  line-height: 110%;
  color: color('black');
  @include mobile {
    font-size: size('fs-lg');
    max-width: 219px;
  }
}

.catalog_list {
  @include flex-column;
  justify-content: center;
  min-height: 100vh;
  align-items: center;
}

.catalog-loader {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.catalog_list_item {
  height: 100%;
  @include flex-column;
  align-items: center;
}

.catalog_list_item_title {
  font-size: size('fs-xl');
  font-weight: weight('medium');
  color: color('black');
  padding: 100px 0 110px;
  @include tablet {
    font-size: size('fs-base');
    padding: 20px 0 40px;
  }
}

.catalog_list_item_button {
  margin: 110px 0 100px;
}

.catalog_list_item_products {
  @include flex-center;
  flex-wrap: wrap;
}

</style>
