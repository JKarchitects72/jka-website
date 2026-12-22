// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// the public address of the site. the live domain answers on www, so every
// canonical link, share card and sitemap entry is built from this.
const SITE = 'https://www.jihadk.com';

// project pages that used to carry a client's name in the address.
// the old address keeps working and forwards to the neutral one.
const moved = {
  'karim-khalile-residence': 'villa-koura',
  'ahmad-residence-carlton': 'residence-corniche',
  'ahmad-residence': 'ramlet-el-bayda-residence-ii',
  'alsalem-residence': 'residence-verdun',
  'bassam-almubarak-residence': 'villa-riyadh-2022',
  'boumatar-residence': 'ramlet-el-bayda-residence-i',
  'pierre-ibrahim-residence': 'residence-bsalim',
  'razmig-kalfayan-residence': 'residence-qornet-chahwan',
  'yaghi-residence': 'residence-sodeco',
};

export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      // forwarding stubs and the not-found page stay out of the sitemap
      filter: (page) =>
        !Object.keys(moved).some((old) => page.includes(`/projects/${old}`)) &&
        !page.endsWith('/404/') &&
        !page.endsWith('/product/'),   // an unfinished placeholder page
    }),
  ],
  redirects: Object.fromEntries(
    Object.entries(moved).map(([from, to]) => [`/projects/${from}`, `/projects/${to}`])
  ),
});
