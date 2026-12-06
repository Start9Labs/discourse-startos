import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.0-latest:1',
  releaseNotes: {
    en_US:
      'Fixes email delivery when the SMTP sender address includes a display name, such as `Discourse <no-reply@example.com>`: the mail server rejected every message. Clears the admin dashboard warning about STARTTLS being disabled when SMTP uses TLS.',
    es_ES:
      'Corrige el envío de correo cuando la dirección del remitente SMTP incluye un nombre visible, como `Discourse <no-reply@example.com>`: el servidor de correo rechazaba todos los mensajes. Elimina el aviso del panel de administración sobre STARTTLS desactivado cuando SMTP usa TLS.',
    de_DE:
      'Behebt den E-Mail-Versand, wenn die SMTP-Absenderadresse einen Anzeigenamen enthält, etwa `Discourse <no-reply@example.com>`: Der Mailserver lehnte jede Nachricht ab. Entfernt die Warnung im Admin-Dashboard, STARTTLS sei deaktiviert, wenn SMTP TLS verwendet.',
    pl_PL:
      'Naprawiono wysyłanie poczty, gdy adres nadawcy SMTP zawiera nazwę wyświetlaną, np. `Discourse <no-reply@example.com>`: serwer pocztowy odrzucał każdą wiadomość. Usunięto ostrzeżenie w panelu administratora o wyłączonym STARTTLS, gdy SMTP używa TLS.',
    fr_FR:
      'Corrige l’envoi des courriels lorsque l’adresse d’expéditeur SMTP comporte un nom d’affichage, comme `Discourse <no-reply@example.com>` : le serveur de messagerie rejetait chaque message. Supprime l’avertissement du tableau de bord d’administration indiquant que STARTTLS est désactivé lorsque SMTP utilise TLS.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
