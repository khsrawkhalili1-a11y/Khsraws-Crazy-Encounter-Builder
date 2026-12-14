# Khsraw's Crazy Encounter Builder — V1.0.11

## iPad: empfohlene Web-App
1. In der alten Version unter Settings → Export backup eine vollständige JSON-Sicherung erstellen und außerhalb des Browsers aufbewahren.
2. KCEB-v1.0.11-PWA.zip entpacken. Alle Dateien aus dem ZIP zusammen in einem Verzeichnis eines statischen HTTPS-Webhosts bereitstellen (keine Serverlogik erforderlich).
3. Die HTTPS-Adresse in Safari öffnen. Über Teilen → Zum Home-Bildschirm die Web-App hinzufügen. Vor der ersten Offline-Nutzung einmal online öffnen, damit der Service Worker alle Dateien speichern kann.
4. Die App vom Home-Bildschirm öffnen und unter Settings → Restore backup die Sicherung importieren. Falls keine Sicherung vorhanden ist, die einzelnen vorhandenen JSON-Pakete unter Content → Import pack importieren.
5. Regelmäßig Backups exportieren. Safari, Dateien-Vorschau und die installierte Web-App können unterschiedliche Speicherbereiche haben. Ein Wechsel von URL oder Browser kann ebenfalls eine erneute Wiederherstellung erfordern. Bestehende Daten werden nicht synchronisiert.

Die PWA enthält nur die frei lizenzierte SRD 5.2.1-Grunddatenbank. Importierte private Erweiterungen bleiben auf dem jeweiligen Gerät. Offline funktioniert die App erst nach erfolgreicher Installation des Service Workers; Browser können lokale Daten löschen. Die ZIP selbst in Dateien zu öffnen ist kein Hosting.

## Desktop: lokale HTML
Die eigenständige HTML kann wie zuvor in einem vollwertigen Desktop-Browser verwendet werden. Die HTML-Version nutzt die neue inkrementelle IndexedDB-Speicherung, aber nicht den externen Import-Worker oder die Offline-Installationsfunktion. Die Dateien-Vorschau auf dem iPad ist kein zuverlässiger Ausführungsort.

## Update
Das JSON-Backupformat bleibt Schema 10. Vor dem Wechsel und vor einem Downgrade immer exportieren. Die bisherige IndexedDB wird bei der ersten Speicherung in das neue interne Format überführt; ältere Versionen lesen nur ihren alten Speicherstand. Bei Hosting-Updates stets alle Dateien gemeinsam ersetzen. Die neue Service-Worker-Version wird nach Schließen alter App-Fenster aktiv.

## Teststatus
Bestehende Core-, UI-Integrations- und Speichertests erfolgreich; zusätzlicher Test für inkrementelle Paket-Speicherung und Worker-Logik mit fünf vorhandenen Erweiterungen (1642 Monster) erfolgreich. Der echte Browser-/Offline-Test konnte nicht ausgeführt werden, weil die Chromium-Installation in der Testumgebung defekt war. Nicht auf einem physischen iPad getestet.
