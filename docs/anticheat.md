# Anti Cheat – Erkennung & Kontrollrichtlinien

Diese Übersicht dient dem Team als Orientierung zur Bewertung von Anti-Cheat-Meldungen. Nicht jede Erkennung bedeutet automatisch, dass ein Spieler einen Cheat verwendet.

## Harmlose Spielerhinweise

Diese Meldungen gelten grundsätzlich als harmlose Hinweise. Sie können bei Bedarf in der Anti-Cheat-Konfiguration deaktiviert werden.

- **AC03** – `DevTools erkannt!`
- **AC06** – `Entwicklermodus erkannt!`
- **AC07** – `Der Spieler hat versucht, mit einer anderen Version als der Release-Version zu spielen!`
- **AC21** – `Der Spieler hat einen Controller verwendet!`
- **AC22** – `Der Spieler hat die erforderliche Discord-Rolle nicht mehr!`

**Maßnahme:** Kein Cheat-Verdacht und keine PC-Kontrolle aufgrund dieser Meldungen.

## PC-Kontrolle erforderlich

Diese Meldungen weisen auf mögliche Manipulationen oder unerlaubte Eingriffe hin und müssen vom zuständigen Team genauer überprüft werden.

- **EventShield01** – `Der Spieler hat versucht, ein Event über einen Executor auszulösen!`
- **Vault01** – `Der Spieler hat versucht, Vault-Informationen manuell abzurufen!`
- **AC01** – `Unzulässiger Schadensmultiplikator erkannt!`
- **AC02** – `Code-Injection erkannt!`
- **AC05** – `Der Spieler hat versucht, Crashes auszulösen!`
- **AC08** – `Der Spieler hat eine Waffe gespawnt, die er nicht in seinem Inventar hatte!`
- **AC09** – `Der Spieler hat eine Blacklist-Waffe verwendet!`
- **AC10** – `Der Spieler hat Blacklist-Munition verwendet!`
- **AC11** – `Der Spieler hat seinen Ped geändert!`
- **AC12** – `Der Spieler hat sich unbesiegbar gemacht!`
- **AC13** – `Der Spieler hat eine Explosion erstellt!`
- **AC14** – `Der Spieler hat Freecam verwendet!`
- **AC15** – `Der Spieler hat sich unsichtbar gemacht!`
- **AC16** – `Blacklist-Kommandos in einem Script gefunden!`
- **AC17** – `Der Spieler hat Killaura verwendet!`
- **AC18** – `Der Spieler hat Massenkills verursacht!`
- **AC19** – `Der Spieler hat eine gesperrte Entity gespawnt!`
- **AC20** – `Der Spieler hat zu viele Entities gespawnt!`
- **AC23** – `Der Spieler hat unendlich Munition verwendet!`
- **AC25** – `Der Spieler hat eine vergrößerte Hitbox verwendet!`
- **AC26** – `Der Spieler hat einen Triggerbot verwendet!`
- **AC27** – `Es wurde ein Cheat-Menü erkannt!`

**Maßnahme:** Logs sichern, Sachverhalt prüfen und eine PC-Kontrolle nach den geltenden Serverregeln durchführen.

## Kann durch ein Script ausgelöst worden sein

Bei diesen Meldungen kann auch ein fehlerhaftes oder entsprechend programmiertes Script die Ursache sein.

- **AC08** – `Der Spieler hat eine Waffe gespawnt, die er nicht in seinem Inventar hatte!`
- **AC11** – `Der Spieler hat seinen Ped geändert!`
- **AC13** – `Der Spieler hat eine Explosion erstellt!`
- **AC18** – `Der Spieler hat Massenkills verursacht!`
- **AC20** – `Der Spieler hat zu viele Entities gespawnt!`
- **AC24** – `Der Spieler hat sich unerlaubt teleportiert!`

**Maßnahme:** Vor einer endgültigen Bewertung die verwendeten Scripts, Ressourcen und Serverlogs überprüfen.

## Kann durch einen Admin ausgelöst worden sein

Bestimmte Admin-Funktionen können Aktionen ausführen, die vom Anti-Cheat ebenfalls erkannt werden.

- **AC08** – `Der Spieler hat eine Waffe gespawnt, die er nicht in seinem Inventar hatte!`
- **AC09** – `Der Spieler hat eine Blacklist-Waffe verwendet!`
- **AC10** – `Der Spieler hat Blacklist-Munition verwendet!`
- **AC11** – `Der Spieler hat seinen Ped geändert!`
- **AC12** – `Der Spieler hat sich unbesiegbar gemacht!`
- **AC14** – `Der Spieler hat Freecam verwendet!`
- **AC15** – `Der Spieler hat sich unsichtbar gemacht!`
- **AC19** – `Der Spieler hat eine gesperrte Entity gespawnt!`
- **AC23** – `Der Spieler hat unendlich Munition verwendet!`

**Maßnahme:** Admin-Aktivitäten, Berechtigungen und entsprechende Logs kontrollieren, bevor ein Verdacht ausgesprochen wird.
