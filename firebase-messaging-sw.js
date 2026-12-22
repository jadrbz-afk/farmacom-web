// Recebe os avisos de venda com o app fechado (Android web e iPhone na tela de início)
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
importScripts("config.js");
if (self.FARMACOM && self.FARMACOM.firebase) {
  firebase.initializeApp(self.FARMACOM.firebase);
  firebase.messaging();
}
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((ws) => {
    for (const w of ws) if ("focus" in w) return w.focus();
    return clients.openWindow("./");
  }));
});
