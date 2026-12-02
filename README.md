# Peyoteros ⚽ Clausura 2026

Calendario de partidos suscribible (Google / Apple / Outlook).

**Página del equipo:** https://juanmarcadena.github.io/yecla-calendario/

- `yecla-clausura-2026.ics` — feed del calendario (auto-actualizable)
- `logo.svg` / `logo.png` — escudo Peyoteros

Compiten como **Yecla** en ADECMAC Segunda División · Sede: Campos de Fútbol Rancho Viejo.

## Backend (resultados, alineaciones, calendario, firma de fotos)

Corre en la Mac de Juan (sustituye a los Vals de Val.town) y se publica con Tailscale Funnel en
`https://juan-martins-macbook-air-3.tail461791.ts.net:8443`:

- `GET /` y `POST /` — resultados, posiciones, jornadas y alineaciones (`DATA_URL` en `index.html` y `alineacion.html`)
- `GET /peyoteros.ics` — calendario suscrito (`webcal://juan-martins-macbook-air-3.tail461791.ts.net:8443/peyoteros.ics`)
- `POST /sign` — firma de subidas a Cloudinary (`WORKER_URL` en `index.html`)

| Qué | Dónde |
|---|---|
| Servidor (Node, sin dependencias) | `~/peyoteros-server/server.mjs` |
| Datos (escritura atómica) | `~/peyoteros-server/data/data.json` |
| Copia de los Vals (1 dic 2026) | `~/peyoteros-server/snapshot/` |
| Config: PIN y secreto de Cloudinary (chmod 600) | `~/.config/peyoteros/config.json` |
| LaunchAgent (arranca al iniciar sesión, KeepAlive) | `~/Library/LaunchAgents/com.user.peyoteros-server.plist` |
| Log | `~/Library/Logs/peyoteros-server.log` |

Reiniciar: `launchctl kickstart -k gui/$(id -u)/com.user.peyoteros-server`
Funnel: `tailscale funnel status` (si se perdió: `tailscale funnel --bg --https=8443 http://127.0.0.1:8790`).
Solo el puerto 8443 es público; el 443 sigue privado al tailnet. Tailscale debe tener "Launch at login" activado.
Si la Mac está dormida o sin red, la página sigue cargando sin marcadores y los calendarios conservan su última copia.
El config se lee en cada petición, así que cambiar el PIN no requiere reiniciar.
