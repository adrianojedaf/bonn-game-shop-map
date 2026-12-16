import Leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';

const BONN = [50.7374, 7.0982];
const map = Leaflet.map('map', { scrollWheelZoom: false }).setView(BONN, 14);

Leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 20,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
}).addTo(map);

const shops = [
  {
    name: 'Ludus Spielwaren',
    emoji: '🧩',
    district: 'Zentrum',
    address: 'Friedrichstraße 8, 53111 Bonn',
    location: [50.7356, 7.1003],
    description: 'Hand-picked board games, wooden toys and juggling gear right in the city centre.',
    website: 'https://www.ludus-spielwaren.de/',
  },
  {
    name: 'Struck',
    emoji: '♟️',
    district: 'Beuel',
    address: 'Friedrich-Breuer-Straße 48-50, 53225 Bonn',
    location: [50.7383, 7.1197],
    description: 'Family games, puzzles and stationery with friendly, personal advice.',
    website: 'https://schreiben-lesen-spielen.de/',
  },
  {
    name: 'Geek Haven',
    emoji: '🐉',
    district: 'Beuel',
    address: 'Rathausstraße 2, 53225 Bonn',
    location: [50.7391, 7.1222],
    description: 'Board games, trading cards, miniatures, tabletop and role-playing games.',
    website: 'https://geek-haven.de/',
  },
];

const shopList = document.querySelector('#shop-list');

const createIcon = (emoji) => {
  return Leaflet.divIcon({
    className: '',
    html: `<div class="shop-marker"><span>${emoji}</span></div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 44],
    popupAnchor: [0, -44],
  });
};

const createPopup = (shop) => {
  return `
    <div class="flex flex-col gap-1">
      <h3 class="pr-6 font-display text-base font-semibold text-rose-700 sm:text-lg">${shop.emoji} ${shop.name}</h3>
      <p class="m-0! text-xs font-medium uppercase tracking-wide text-stone-400">${shop.district}</p>
      <p class="m-0! text-sm text-stone-700">${shop.description}</p>
      <p class="m-0! text-sm text-stone-500">📍 ${shop.address}</p>
      <a href="${shop.website}" target="_blank" class="mt-1 text-sm font-semibold text-orange-600! hover:underline">Visit website →</a>
    </div>
  `;
};

shops.forEach((shop) => {
  const icon = createIcon(shop.emoji);
  const popupContent = createPopup(shop);

  const marker = Leaflet.marker(shop.location, { icon: icon });
  marker.bindPopup(popupContent);
  marker.addTo(map);

  const street = shop.address.split(',')[0];

  const item = document.createElement('li');
  item.innerHTML = `
    <button class="w-full cursor-pointer rounded-xl border-2 border-transparent bg-white p-4 text-left shadow-md transition hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-lg">
      <div class="flex items-center gap-3">
        <span class="text-3xl">${shop.emoji}</span>
        <div>
          <p class="font-display text-lg font-semibold text-stone-800">${shop.name}</p>
          <p class="text-sm text-stone-500">${shop.district} · ${street}</p>
        </div>
      </div>
    </button>
  `;

  const showShopOnMap = () => {
    const zoom = 18;
    const mapHeight = map.getSize().y;

    const shopPoint = map.project(shop.location, zoom);
    shopPoint.y = shopPoint.y - mapHeight / 4;
    const targetCenter = map.unproject(shopPoint, zoom);

    const mapElement = document.querySelector('#map');
    mapElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    map.flyTo(targetCenter, zoom, { duration: 1 });

    map.once('moveend', () => {
      marker.openPopup();
    });
  };

  const button = item.querySelector('button');
  button.addEventListener('click', showShopOnMap);

  shopList.append(item);
});

const shopLocations = shops.map((shop) => {
  return shop.location;
});

const bounds = Leaflet.latLngBounds(shopLocations);
map.fitBounds(bounds, { padding: [60, 60] });
