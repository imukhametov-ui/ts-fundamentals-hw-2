// src/main.ts

import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './pixabay-api';
import { initRender } from './render-functions';
import Pagination from './pagination';

// Типізовані DOM елементи
// Якщо у вас form має class="form" замість id="search-form"
const form = document.querySelector<HTMLFormElement>('.form');
const searchInput = document.querySelector<HTMLInputElement>('input[name="search-text"]');
const gallery = document.querySelector<HTMLElement>('.gallery');
const loader = document.querySelector<HTMLElement>('.loader');
const loadMoreBtn = document.querySelector<HTMLButtonElement>('.load-more');

// Перевірка наявності всіх необхідних елементів
if (!form || !searchInput || !gallery || !loader || !loadMoreBtn) {
  throw new Error('Required DOM elements not found');
}

// Ініціалізація render API
const render = initRender({ gallery, loader, loadMoreBtn });

// Стан додатка
let query: string = '';
const pagination = new Pagination(15);

// Обробник відправки форми
function onFormSubmit(event: Event): void {
  event.preventDefault();

  if (!searchInput) return;
  
  query = searchInput.value.trim();

  if (!query) {
    iziToast.warning({
      title: 'Warning',
      message: 'Please enter a search query',
      position: 'topRight',
    });
    return;
  }

  // Скидаємо стан
  pagination.resetPage();
  render.clearGallery();
  render.hideLoadMoreBtn();

  // Виконуємо пошук
  fetchAndRender();
}

// Обробник кнопки "Load more"
function onLoadMoreClick(): void {
  pagination.nextPage();
  fetchAndRender();
}

// Функція запиту та рендерингу
async function fetchAndRender(): Promise<void> {
  try {
    render.showLoader();

    const data = await getImagesByQuery(query, pagination.getPage());

    render.hideLoader();

    if (data.hits.length === 0) {
      iziToast.error({
        title: 'Error',
        message: 'Sorry, there are no images matching your search query. Please try again!',
        position: 'topRight',
      });
      return;
    }

    render.renderGallery(data.hits);

    // Показуємо кнопку "Load more", якщо є ще сторінки
    if (pagination.hasMorePages(data.totalHits)) {
      render.showLoadMoreBtn();
    } else {
      render.hideLoadMoreBtn();
      iziToast.info({
        title: 'Info',
        message: "We're sorry, but you've reached the end of search results.",
        position: 'topRight',
      });
    }

    // Плавний скролл після завантаження нових зображень
    if (pagination.getPage() > 1) {
      smoothScroll();
    }
  } catch (error) {
    render.hideLoader();
    console.error('Error:', error);
    iziToast.error({
      title: 'Error',
      message: 'Something went wrong. Please try again later.',
      position: 'topRight',
    });
  }
}

// Плавний скролл
function smoothScroll(): void {
  const galleryItem = document.querySelector<HTMLElement>('.gallery-item');
  
  if (galleryItem) {
    const cardHeight = galleryItem.getBoundingClientRect().height;
    window.scrollBy({
      top: cardHeight * 2,
      behavior: 'smooth',
    });
  }
}

// Слухачі подій
form.addEventListener('submit', onFormSubmit);
loadMoreBtn.addEventListener('click', onLoadMoreClick);

// Початково ховаємо лоадер і кнопку
render.hideLoader();
render.hideLoadMoreBtn();