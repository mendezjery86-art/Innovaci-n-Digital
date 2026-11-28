const addResourcesToCache = async (resources) => {
  const cache = await caches.open("InnovacionDGV1");
  await cache.addAll(resources);
};

self.addEventListener("install", (event) => {
  event.waitUntil(
    addResourcesToCache([
        "/",
        "/contacto.html",
        "/nosotros.html",
        "/portafolio.html",
        "/index.html",
        "/servicios.html",
        "/styles.css",
        "/sw.js",
        "/manifest.json",
        "/script.js",

        "/js/app.js",

        "/iconos/icono.jpg",
        "/iconos/icono48.png",
        "/iconos/icono72.png",
        "/iconos/icono96.png",
        "/iconos/icono144.png",
        "/iconos/icono168.png",
        "/iconos/icono192.png",
        "/BANNER1.png",
        "/BANNER2.png",
        "/FLAYER.png",
        "/img_1.jpeg",
        "/img_2.jpeg",
        "/img_3.jpeg",
        "/LOGO_BLANCO.png",
        "/LOGO_PRINCIPAL.png",
        "/LOGO_TRANSPARENTE.png",

        "/portfolio-gallery.js",
        "/portfolio-gallery.css",
        "/webfonts/fa-brands-400.woff2",
        "/webfonts/fa-regular-400.woff2",
        "/webfonts/fa-solid-900.woff2",
        "/webfonts/fa-v4compatibility.woff2",
    ]),
  );
});

const cacheFirst = async (request) => {
  const responseFromCache = await caches.match(request);
  if (responseFromCache) {
    console.log('desde cache...'+request.url);
    return responseFromCache;
  }
    console.log('desde servidor...'+request.url);
  return fetch(request);
};

self.addEventListener("fetch", (event) => {
  event.respondWith(cacheFirst(event.request));
});