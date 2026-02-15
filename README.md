# EisExpress – Demo für ein Gastro-Terminal

Eine kleine Beispiel-App für ein **Eiscafé**:

- Service-Terminal an der Theke erfasst Bestellungen.
- Küchen-Terminal sieht alle Tickets sofort.
- Status-Workflow: **Offen → In Arbeit → Fertig**.
- Mit KPIs für schnelle Übersicht.

## Starten

Da es eine reine HTML/CSS/JS-App ist, reicht ein kleiner Webserver:

```bash
python3 -m http.server 4173
```

Dann im Browser öffnen:

- `http://localhost:4173`

## Idee für den Echtbetrieb

Für echte, getrennte Geräte (mehrere Terminals) kann man den gleichen Ablauf mit:

- Backend API (z. B. Node/Express, FastAPI)
- Datenbank (z. B. PostgreSQL)
- Live-Updates via WebSockets

umsetzen.
