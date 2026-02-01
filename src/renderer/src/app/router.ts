import { createMemoryHistory, createRouter } from 'vue-router';

import { HomePage } from './home-page';
import { AboutPage } from './about-page';

const routes = [
  { path: '/', component: HomePage },
  { path: '/about', component: AboutPage },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
