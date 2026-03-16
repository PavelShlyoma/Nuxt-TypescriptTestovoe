<template>
  <footer>
    <nav class="footer_content container">
      <ul class="footer_nav">
        <li>
          <h2>Каталог</h2>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Все бренды</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Nike</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Adidas</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Puma</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">New Balance</NuxtLink>
        </li>
      </ul>
      <ul class="footer_nav">
        <li>
          <h2>Помощь</h2>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Доставка</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Заказ и оплата</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Обмен и Возврат</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">F. A. Q.</NuxtLink>
        </li>
      </ul>
      <ul class="footer_nav">
        <h2>Информация</h2>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Преимущества</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Гарантия и безопасность</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Индивидуальный заказ</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Акции</NuxtLink>
        </li>
      </ul>
      <ul class="footer_nav">
        <li>
          <h2>Компания</h2>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">О нас</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Блог</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Отзывы</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="footer_nav--link">Контакты</NuxtLink>
        </li>
      </ul>
    </nav>
  </footer>
</template>

<style lang="scss" scoped>
footer {
  background-color: color('black');
}

.footer_content {
  color: color('dark');
  @include flex-center;
  padding: 100px 60px;
  gap: 20px;
  @include tablet {
    @include flex-column;
    padding: 60px 0px 60px 20px;
    gap: 60px;
  }
}

h2 {
  font-size: size('fs-sm');
  font-weight: weight('regular');
}

.footer_nav {
  width: 315px;
  height: 190px;
  @include tablet {
    width: 219px;
    height: 100%;
  }
}

.footer_nav--link {
  color: color('white');
  font-weight: weight('regular');
  font-size: size('fs-sm');
  line-height: 140%;
  margin-top: 14px;
}
</style>
