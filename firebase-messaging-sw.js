// firebase-messaging-sw.js
// Service Worker para notificaciones push en segundo plano
// Sistema de Asistencia Docente — Panel del Director

importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCkfYJtTZMvaYl6QW6I80vPAP6skHK4TZo",
  authDomain: "john-andrews-4c50b.firebaseapp.com",
  databaseURL: "https://john-andrews-4c50b-default-rtdb.firebaseio.com",
  projectId: "john-andrews-4c50b",
  storageBucket: "john-andrews-4c50b.firebasestorage.app",
  messagingSenderId: "214314902933",
  appId: "1:214314902933:web:9a4d8cc2ede583915ec29c"
});

const messaging = firebase.messaging();

// Recibe notificaciones cuando la URL está cerrada o en segundo plano
messaging.onBackgroundMessage(function(payload) {
  console.log('[SW] Notificación en segundo plano:', payload);

  const title = payload.notification?.title || '📋 Nueva Asistencia';
  const body  = payload.notification?.body  || 'Un docente ha marcado asistencia.';

  self.registration.showNotification(title, {
    body:      body,
    icon:      'https://cdn-icons-png.flaticon.com/512/1554/1554401.png',
    badge:     'https://cdn-icons-png.flaticon.com/512/1554/1554401.png',
    vibrate:   [200, 100, 200],
    tag:       'asistencia-docente',
    renotify:  true,
    actions: [{ action: 'ver', title: '👁 Ver panel' }]
  });
});

// Al tocar la notificación → abre o enfoca el panel
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list) {
      for (const client of list) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});
