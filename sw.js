// Impala Handcrafted app: service worker.
// It makes the app installable and shows phone notifications. It does not keep old copies of the app,
// so customers always get the newest version.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () { /* always use the network */ });
self.addEventListener("push", function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "Impala Handcrafted", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(String(d.title || "Impala Handcrafted").slice(0, 80), { body: String(d.body || "").slice(0, 200), icon: "icon-192.png", badge: "icon-192.png", tag: String(d.tag || "impala"), data: { order: String(d.order || "") } }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) { if ("focus" in list[i]) return list[i].focus(); }
    return self.clients.openWindow("./");
  }));
});
