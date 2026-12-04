Event-Board – Intranet für Auszubildende
Projektbeschreibung:
Das Event-Board ist eine Webanwendung für ein internes Unternehmens-Intranet. Auszubildende können sich registrieren, Veranstaltungen erstellen und die Veranstaltungen anderer Nutzer ansehen.

Verwendete Technologien:
- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Datenbank: PostgreSQL
  
Voraussetzungen:
Für die lokale Ausführung werden folgende Programme benötigt:
- Node.js
- PostgreSQL

Installation:

1. Jeweils im Backend Ordner und im Frontend Ordner einmal in powershell eingeben: npm install

2. Im Backend Ordner eine .env Datei erstellen und mit folgendem Inhalt:

PORT=3001

DB_HOST=localhost
DB_PORT=5432
DB_NAME=event_board
DB_USER=postgres
DB_PASSWORD=postgres

JWT_SECRET=osterhase

3. In Postgres eine Datenbank erstellen namens event_board
   
5. In Powershell im Backend Ordner folgenden Command ausführen um die Tabellen zu erstellen:
psql -U postgres -d event_board -f database.sql

Lokalen Server starten:

2 Terminals sind benötigt um einmal den Backend server zu starten und einmal den Frontend server zu starten.
Bei beiden Ordnern mit powershell npm run dev eingeben um die server zu starten
um die Webseite zu laden funktioniert dann der link: http://localhost:5174/
