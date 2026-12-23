// Shows the "results are in" message and opens the game when it's tapped.
self.addEventListener('push', e => {
  const m = e.data ? e.data.json() : { title: 'Jingle Bell Battle', body: 'The results are in!' };
  e.waitUntil(self.registration.showNotification(m.title, { body: m.body, icon: 'touch-icon.png', tag: 'result' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(open => (open[0] ? open[0].focus() : clients.openWindow(self.registration.scope))));
});
