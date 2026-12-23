import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2027.1.0-latest:0',
  releaseNotes: {
    en_US: `Updated Discourse to 2027.1.0-latest.

- Adds a built-in Documentation plugin, the Concord theme, slow mode rules for topics and unsubscribing from one type of email at a time.
- Fixes dozens of security vulnerabilities, including ways around the admin IP allowlist, leaks of private chats and hidden posts, and crafted posts that could stall the forum.
- Custom themes that still rely on \`.hbs\` or \`.js.es6\` files lose what those files provide. Update such themes under **Admin → Appearance**.
- Forums that kept the special Uncategorized category now have it as an ordinary category.

[Full upstream changes](https://github.com/discourse/discourse/compare/v2026.12.0-latest...v2027.1.0-latest).`,
    es_ES: `Discourse actualizado a 2027.1.0-latest.

- Añade un complemento de documentación integrado, el tema Concord, reglas de modo lento para los temas de discusión y la posibilidad de darse de baja de un solo tipo de correo.
- Corrige decenas de vulnerabilidades de seguridad, entre ellas formas de eludir la lista de IP permitidas para administradores, filtraciones de chats privados y publicaciones ocultas, y publicaciones manipuladas que podían bloquear el foro.
- Los temas visuales personalizados que aún dependen de archivos \`.hbs\` o \`.js.es6\` pierden lo que esos archivos aportaban. Actualízalos en **Administrador → Aspecto**.
- Los foros que conservaban la categoría especial «Sin categoría» ahora la tienen como una categoría normal.

[Todos los cambios de Discourse](https://github.com/discourse/discourse/compare/v2026.12.0-latest...v2027.1.0-latest).`,
    de_DE: `Discourse auf 2027.1.0-latest aktualisiert.

- Fügt ein integriertes Dokumentations-Plugin, das Theme Concord, Regeln für den langsamen Modus von Themen und das Abbestellen einzelner E-Mail-Arten hinzu.
- Behebt Dutzende Sicherheitslücken, darunter Umgehungen der IP-Zulassungsliste für Administratoren, die Offenlegung privater Chats und verborgener Beiträge sowie präparierte Beiträge, die das Forum blockieren konnten.
- Eigene Themes, die noch auf \`.hbs\`- oder \`.js.es6\`-Dateien angewiesen sind, verlieren deren Funktionen. Aktualisiere solche Themes unter **Administration → Erscheinungsbild**.
- Foren, die die besondere Kategorie „Nicht kategorisiert“ behalten hatten, führen sie nun als gewöhnliche Kategorie.

[Alle Discourse-Änderungen](https://github.com/discourse/discourse/compare/v2026.12.0-latest...v2027.1.0-latest).`,
    pl_PL: `Zaktualizowano Discourse do 2027.1.0-latest.

- Dodano wbudowaną wtyczkę dokumentacji, motyw Concord, reguły trybu powolnego dla tematów oraz rezygnację z pojedynczego rodzaju wiadomości e-mail.
- Naprawiono dziesiątki podatności bezpieczeństwa, w tym obejścia listy dozwolonych adresów IP administratorów, wycieki prywatnych czatów i ukrytych wpisów oraz spreparowane wpisy, które mogły zablokować forum.
- Własne motywy, które nadal korzystają z plików \`.hbs\` lub \`.js.es6\`, tracą funkcje zapewniane przez te pliki. Zaktualizuj takie motywy w sekcji **Administracja → Wygląd**.
- Na forach, które zachowały specjalną kategorię „Bez kategorii”, jest ona teraz zwykłą kategorią.

[Pełna lista zmian Discourse](https://github.com/discourse/discourse/compare/v2026.12.0-latest...v2027.1.0-latest).`,
    fr_FR: `Discourse mis à jour vers 2027.1.0-latest.

- Ajoute une extension de documentation intégrée, le thème Concord, des règles de mode ralenti pour les sujets et le désabonnement d’un seul type d’e-mail.
- Corrige des dizaines de vulnérabilités de sécurité, dont des contournements de la liste d’adresses IP autorisées pour les administrateurs, des fuites de discussions privées et de messages masqués, et des messages piégés capables de bloquer le forum.
- Les thèmes personnalisés qui dépendent encore de fichiers \`.hbs\` ou \`.js.es6\` perdent ce que ces fichiers apportaient. Mettez ces thèmes à jour sous **Administration → Apparence**.
- Les forums qui avaient conservé la catégorie spéciale « Sans catégorie » l’ont désormais comme catégorie ordinaire.

[Tous les changements de Discourse](https://github.com/discourse/discourse/compare/v2026.12.0-latest...v2027.1.0-latest).`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
