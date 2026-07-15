import { createElement } from './createElement.js';

const podcastList = document.querySelector('.container__podcast-list');
const BaseURL = 'https://listen-api-test.listennotes.com/api/v2';

const fetchPodcasts = () => {
  const url = `${BaseURL}/best_podcasts?sort=recent_published_first&page=1`;

  fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  })
    .then((res) => res.json())
    .then((data) => createPodcastList(data));
};

const createPodcastList = (data) => {
  const arrPodcast = data.podcasts;

  arrPodcast.forEach((item) => {
    const podcastItem = createElement('div', 'podcast__item', podcastList, item);
    createBlockPodcast(item, podcastItem);
  });
};

const createBlockPodcast = (item, podcastItem) => {
  createElement('img', 'podcast__item-img', podcastItem, { image: item.image });
  createElement('h3', 'podcast__item-title', podcastItem, { text: item.title });
  createElement('h4', 'podcast__item-publisher', podcastItem, { text: item.publisher });
};

fetchPodcasts();