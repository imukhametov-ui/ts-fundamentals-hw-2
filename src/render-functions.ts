// src/render-functions.ts

import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';
import type { PixabayImage } from './types/pixabay';

type RenderAPI = {
  renderGallery: (images: PixabayImage[]) => void;
  clearGallery: () => void;
  showLoader: () => void;
  hideLoader: () => void;
  showLoadMoreBtn: () => void;
  hideLoadMoreBtn: () => void;
  refreshLightbox: () => void;
};

type RenderElements = {
  gallery: HTMLElement;
  loader: HTMLElement;
  loadMoreBtn: HTMLButtonElement;
};

export function initRender(elements: RenderElements): RenderAPI {
  const { gallery, loader, loadMoreBtn } = elements;

  let lightbox: SimpleLightbox | null = null;

  function renderGallery(images: PixabayImage[]): void {
    const markup = images
      .map(
        (image) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${image.largeImageURL}">
          <img
            class="gallery-image"
            src="${image.webformatURL}"
            alt="${image.tags}"
            loading="lazy"
          />
        </a>
        <div class="image-info">
          <p><b>Likes:</b> ${image.likes}</p>
          <p><b>Views:</b> ${image.views}</p>
          <p><b>Comments:</b> ${image.comments}</p>
          <p><b>Downloads:</b> ${image.downloads}</p>
        </div>
      </li>
    `
      )
      .join('');

    gallery.insertAdjacentHTML('beforeend', markup);

    if (!lightbox) {
      lightbox = new SimpleLightbox('.gallery a', {
        captions: true,
        captionsData: 'alt',
        captionDelay: 250,
      });
    } else {
      lightbox.refresh();
    }
  }

  function clearGallery(): void {
    gallery.innerHTML = '';
  }

  function showLoader(): void {
    loader.classList.remove('hidden');
  }

  function hideLoader(): void {
    loader.classList.add('hidden');
  }

  function showLoadMoreBtn(): void {
    loadMoreBtn.classList.remove('hidden');
  }

  function hideLoadMoreBtn(): void {
    loadMoreBtn.classList.add('hidden');
  }

  function refreshLightbox(): void {
    if (lightbox) {
      lightbox.refresh();
    }
  }

  return {
    renderGallery,
    clearGallery,
    showLoader,
    hideLoader,
    showLoadMoreBtn,
    hideLoadMoreBtn,
    refreshLightbox,
  };
}