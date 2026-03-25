const CACHE_NAME = 'ecomm-v1';
const ASSETS = ['index.html', 'style.css'];

// 1. Install Event: Cache the UI Shell
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    );
});

// 2. Fetch Event: Serve from Cache if Offline
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});

// 3. Sync Event: Handle background tasks
self.addEventListener('sync', (event) => {
    if (event.tag === 'order-sync') {
        console.log("Syncing orders in background...");
        // Here you would call an API to send the order
    }
});

// 4. Push Event: Show notifications
self.addEventListener('push', (event) => {
    const options = {
        body: 'Your order has been shipped!',
        icon: 'https://via.placeholder.com/192'
    };
    event.waitUntil(
        self.registration.showNotification('Store Update', options)
    );
});