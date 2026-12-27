// Referencias públicas de duración de rutas directas, consultadas el 27-12-2026.
// No son horarios reservados ni incluyen conexiones. Se confirman al cotizar.
export const FLIGHT_TIMES = {
  GPS: { GYE: { label: '2 h 05 min', source: 'https://www.flightsfrom.com/GYE-GPS' }, UIO: { label: '2 h 20 min', source: 'https://www.flightsfrom.com/UIO-GPS' } },
  PTY: { GYE: { label: '2 h 20 min', source: 'https://www.flightsfrom.com/GYE-PTY' }, UIO: { label: '2 h 04 min', source: 'https://www.flightsfrom.com/UIO-PTY' } },
  PUJ: { GYE: { label: '3 h 55 min', source: 'https://www.flightsfrom.com/GYE-PUJ' }, UIO: { label: 'Según conexión', connection: true, source: 'https://www.flightsfrom.com/UIO-PUJ' } },
}
