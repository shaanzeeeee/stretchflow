const CACHE_NAME = "stretchflow-v1";
const ASSETS = ["/", "/dashboard", "/stretches", "/session", "/settings"];

// Install — cache app shell
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

// Fetch — network first, cache fallback
self.addEventListener("fetch", (event) => {
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});

// Push — show notification
self.addEventListener("push", (event) => {
    const data = event.data?.json() ?? {
        title: "🧘 Time to Stretch!",
        body: "Take a quick stretch break to stay flexible.",
    };

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: data.icon || "/icon-192.png",
            badge: "/icon-192.png",
            data: { url: data.stretchId ? `/stretches/${data.stretchId}` : "/session" },
            actions: [
                { action: "start", title: "Start Now" },
                { action: "snooze", title: "Snooze 10 min" },
            ],
        })
    );
});

// Notification click
self.addEventListener("notificationclick", (event) => {
    event.notification.close();

    const url = event.notification.data?.url || "/session";

    if (event.action === "snooze") {
        // Snooze for 10 minutes
        setTimeout(() => {
            self.registration.showNotification("🧘 Snooze Over!", {
                body: "Ready to stretch now?",
                icon: "/icon-192.png",
                data: { url: "/session" },
            });
        }, 10 * 60 * 1000);
        return;
    }

    event.waitUntil(
        self.clients
            .matchAll({ type: "window", includeUncontrolled: true })
            .then((clients) => {
                for (const client of clients) {
                    if ("focus" in client) {
                        client.navigate(url);
                        return client.focus();
                    }
                }
                return self.clients.openWindow(url);
            })
    );
});
