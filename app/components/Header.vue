<template>
  <header>
    <nav>
      <ul class="header_nav">
        <li>
          <NuxtLink to="/" class="header_nav--link">Мужчинам</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="header_nav--link">Женщинам</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="header_nav--link">Каталог</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="header_nav--link">Доставка</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="header_nav--link">Блог</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/" class="header_nav--link">О нас</NuxtLink>
        </li>
      </ul>
    </nav>
    <div class="mobile_menu">
      <div class="square--red"></div>
      <button class="hamburger">
        <span class="hamburger_box">
          <span class="hamburger--inner"></span>
        </span>
      </button>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header_nav {
  @include flex-center;
  gap: 40px;
  margin-top: 20px;
  padding: 10px 24px;
  background-color: color('gray');
  max-width: 590px;
  justify-self: center;
  @include tablet {
    display: none;
  }
}

.header_nav--link {
  color: color('black');
  font-weight: weight('regular');
  font-size: size('fs-sm');
  line-height: 20px;
}

.mobile_menu {
  @include flex-between;
  @include tablet {
    margin: 20px 60px 0;
  }
  @include mobile {
    margin: 10px 20px;
  }
}

.square--red {
  width: 42px;
  height: 42px;
  background-color: color('red');
  margin-top: -59px;
  line-height: 0px;
  margin-left: 60px;
  @include tablet {
    margin: 0;
  }
}

.hamburger {
  display: none;
  padding: 0;
  background: color('gray');
  border: none;
  cursor: pointer;
  width: 40px;
  height: 40px;
  @include tablet {
    display: block;
  }
}

.hamburger_box {
  width: 24px;
  height: 24px;
  display: inline-block;
  position: relative;
}

.hamburger--inner {
  width: 17px;
  height: 2px;
  background-color: color('black');
  position: absolute;
  left: 3px;
  top: 50%;
  transform: translateY(-50%);
  transition: background-color 0.3s;
}

.hamburger--inner::before,
.hamburger--inner::after {
  content: '';
  width: 17px;
  height: 2px;
  background-color: color('black');
  position: absolute;
  left: 0;
  transition: transform 0.3s;
}

.hamburger--inner::before {
  top: -3px;
}

.hamburger--inner::after {
  top: 3px;
}

.hamburger.active .hamburger--inner {
  background-color: transparent;
}

.hamburger.active .hamburger--inner::before {
  transform: translateY(3px) rotate(45deg);
}

.hamburger.active .hamburger--inner::after {
  transform: translateY(-3px) rotate(-45deg);
}
</style>
