// Swipper
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';

const swiper = new Swiper('.swiper', {
  // Optional parameters
  slidesPerView: 2,
	spaceBetween: 16,
	loop: true,
	breakpoints:{
		670: {
			slidesPerView: 3,
			spaceBetween: 24
		}
	},
	pagination: {
		el: ".swiper-pagination",
		clickable: true,
	}
});

// Мобильная навигация
import mobileNav from './modules/mobile-nav.js';
mobileNav();

// Аккордион
import accordion from './modules/accordion.js';
accordion();