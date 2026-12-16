// Ilustraciones planas de cada destino (SVG propio, sin texto).
// Se usan en la vista previa publicada, que no puede cargar fotos externas,
// y como respaldo mientras carga una foto. La web real muestra fotos de Unsplash.

const W = 1600
const H = 1067

const sky = (a, b) =>
  `<defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='${W}' height='${H}' fill='url(#s)'/>`
const sun = (x, y, r = 90, c = '#ffd46b') => `<circle cx='${x}' cy='${y}' r='${r * 1.7}' fill='${c}' opacity='.18'/><circle cx='${x}' cy='${y}' r='${r}' fill='${c}'/>`
const cloud = (x, y, s = 1) =>
  `<g transform='translate(${x} ${y}) scale(${s})' fill='#fff' opacity='.85'><ellipse cx='0' cy='0' rx='90' ry='34'/><ellipse cx='60' cy='-22' rx='60' ry='40'/><ellipse cx='120' cy='0' rx='80' ry='30'/></g>`
const sea = (y, c1, c2) =>
  `<rect y='${y}' width='${W}' height='${H - y}' fill='${c1}'/><path d='M0 ${y + 40} q100 -18 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0' stroke='${c2}' stroke-width='6' fill='none' opacity='.5'/><path d='M0 ${y + 110} q120 -20 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0' stroke='${c2}' stroke-width='5' fill='none' opacity='.35'/>`
const palm = (x, y, s = 1, c = '#1f5a46') =>
  `<g transform='translate(${x} ${y}) scale(${s})'><path d='M0 0 C10 -120 30 -220 70 -330' stroke='#7a5230' stroke-width='22' fill='none' stroke-linecap='round'/><g fill='${c}' transform='translate(70 -330)'><path d='M0 0 C-80 -40 -170 -10 -220 60 C-150 10 -80 0 0 0Z'/><path d='M0 0 C60 -70 160 -70 220 -10 C150 -30 70 -20 0 0Z'/><path d='M0 0 C-30 -90 -110 -140 -190 -130 C-110 -110 -50 -60 0 0Z'/><path d='M0 0 C40 30 100 90 120 170 C80 100 40 50 0 0Z'/><path d='M0 0 C-50 30 -90 100 -90 170 C-60 100 -30 50 0 0Z'/></g></g>`

const SCENES = {
  // Galápagos: tortuga gigante sobre tierra volcánica
  galapagos: () =>
    sky('#8fc7d9', '#e8f1e4') +
    sun(1280, 230, 80) +
    `<path d='M0 560 C300 470 520 520 760 470 C1000 420 1260 500 1600 450 V1067 H0Z' fill='#7c9a6a'/>` +
    `<path d='M0 700 C400 640 900 690 1600 640 V1067 H0Z' fill='#5e4b3c'/>` +
    `<g transform='translate(620 560)'><ellipse cx='260' cy='330' rx='330' ry='40' fill='#000' opacity='.18'/><path d='M40 300 C40 120 160 30 280 30 C420 30 520 140 520 300Z' fill='#4a4036'/><g fill='none' stroke='#2f2822' stroke-width='9'><path d='M150 120 L230 170 L330 170 L410 120'/><path d='M230 170 L200 300 M330 170 L360 300 M90 220 L200 230 M470 220 L360 230'/></g><path d='M520 250 C600 200 660 200 700 230 C720 250 700 290 660 290 L560 300Z' fill='#6b5d4f'/><circle cx='670' cy='240' r='7' fill='#1b1712'/><rect x='90' y='290' width='70' height='70' rx='26' fill='#6b5d4f'/><rect x='400' y='290' width='70' height='70' rx='26' fill='#6b5d4f'/></g>` +
    `<g fill='#3c6b4c'><rect x='180' y='380' width='34' height='200' rx='17'/><rect x='130' y='440' width='28' height='90' rx='14'/><rect x='236' y='420' width='28' height='80' rx='14'/></g>`,

  // Playa de Galápagos: arena blanca, mar turquesa y lobo marino
  galapagosPlaya: () =>
    sky('#7cc3e8', '#dff1f7') +
    cloud(260, 200, 1.1) +
    cloud(1120, 150, 0.9) +
    sea(520, '#2aa7bf', '#e9fbff') +
    `<path d='M0 760 C420 690 900 740 1600 690 V1067 H0Z' fill='#f4ead2'/>` +
    `<g transform='translate(820 760)'><ellipse cx='120' cy='96' rx='200' ry='24' fill='#000' opacity='.15'/><path d='M-60 80 C-20 20 120 0 220 40 C270 60 300 40 320 10 C330 50 300 90 240 96 Z' fill='#6d6158'/><circle cx='300' cy='22' r='26' fill='#6d6158'/><circle cx='310' cy='16' r='5' fill='#1b1712'/></g>`,

  // Ciudad de Panamá: rascacielos frente al mar
  panama: () =>
    sky('#6fb3e6', '#e4f1fb') +
    sun(260, 220, 70) +
    cloud(1050, 170) +
    `<g fill='#3e6a96'>${[
      [500, 300, 90], [600, 220, 80], [690, 340, 70], [770, 180, 100], [880, 280, 80], [970, 240, 90], [1070, 330, 70], [1150, 200, 80], [1240, 300, 90],
    ]
      .map(([x, top, w]) => `<rect x='${x}' y='${top}' width='${w}' height='${620 - top}'/>`)
      .join('')}</g>` +
    `<g fill='#cfe3f3' opacity='.55'>${Array.from({ length: 9 }, (_, i) => `<rect x='${790 + (i % 3) * 26}' y='${220 + Math.floor(i / 3) * 70}' width='12' height='40'/>`).join('')}</g>` +
    `<path d='M770 180 L870 180 L870 140 C840 120 800 150 770 180Z' fill='#2e5682'/>` +
    sea(620, '#2f86b8', '#d7ecf8') +
    `<path d='M0 900 C500 860 1100 900 1600 860 V1067 H0Z' fill='#4d7c4a'/>`,

  // San Blas: isla pequeña con palmeras
  sanBlas: () =>
    sky('#76c9ea', '#e6f6fb') +
    cloud(300, 220) +
    sea(560, '#1fb5c4', '#eafcff') +
    `<ellipse cx='800' cy='690' rx='420' ry='70' fill='#f6ecd2'/>` +
    palm(640, 680, 1, '#1d6b4e') +
    palm(860, 690, 0.8, '#26805c') +
    palm(980, 690, 0.65, '#1d6b4e'),

  // Casco antiguo de Panamá: fachadas coloniales
  casco: () =>
    sky('#86bfe8', '#eef5fb') +
    `<g>${[
      ['#e9b872', 120], ['#d9806a', 400], ['#f1d9a8', 680], ['#8fb6c9', 960], ['#e6a26b', 1240],
    ]
      .map(([c, x]) => `<rect x='${x}' y='330' width='260' height='740' fill='${c}'/><rect x='${x}' y='310' width='260' height='30' fill='#fff' opacity='.7'/>${[0, 1].map((r) => [0, 1, 2].map((k) => `<rect x='${x + 28 + k * 76}' y='${420 + r * 220}' width='48' height='120' rx='24' fill='#2e4869' opacity='.8'/><rect x='${x + 20 + k * 76}' y='${545 + r * 220}' width='64' height='12' fill='#fff'/>`).join('')).join('')}`)
      .join('')}</g>` +
    `<rect y='900' width='${W}' height='170' fill='#b9a58b'/>`,

  // Panamá: canal con barco
  canal: () =>
    sky('#8cc6ea', '#f1f7fb') +
    `<path d='M0 520 C300 430 600 480 800 440 C1100 380 1300 470 1600 430 V1067 H0Z' fill='#5b8f5a'/>` +
    `<rect y='640' width='${W}' height='260' fill='#3a88b8'/><rect y='630' width='${W}' height='16' fill='#c9c3b5'/><rect y='890' width='${W}' height='16' fill='#c9c3b5'/>` +
    `<g transform='translate(420 520)'><path d='M0 160 L760 160 L700 250 L60 250Z' fill='#2e4869'/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x='${80 + i * 100}' y='${60 + (i % 2) * 20}' width='90' height='${100 - (i % 2) * 20}' fill='${['#d9806a', '#ecba53', '#5b7fa8', '#e9e2d4', '#d9806a', '#ecba53'][i]}'/>`).join('')}<rect x='640' y='40' width='70' height='120' fill='#fff'/></g>` +
    `<rect y='906' width='${W}' height='170' fill='#6d9b5f'/>`,

  // Punta Cana: palmeras inclinadas y mar caribe
  puntaCana: () =>
    sky('#5cc0e6', '#e9f8fc') +
    sun(1260, 210, 80) +
    sea(560, '#13b3c2', '#e9fdff') +
    `<path d='M0 760 C500 700 1000 760 1600 700 V1067 H0Z' fill='#f6ead0'/>` +
    palm(220, 860, 1.15, '#17734f') +
    palm(420, 820, 0.85, '#1f8a5f') +
    `<g transform='translate(1050 820)'><rect x='0' y='0' width='240' height='14' rx='7' fill='#fff'/><rect x='10' y='14' width='10' height='40' fill='#fff'/><rect x='220' y='14' width='10' height='40' fill='#fff'/><path d='M60 -10 L120 -180 L180 -10Z' fill='#ecba53'/><rect x='116' y='-180' width='8' height='190' fill='#8a6a44'/></g>`,

  // Guayaquil: malecón, rueda La Perla y cerro Santa Ana con faro
  guayaquil: () =>
    sky('#79b5e3', '#eaf3fb') +
    sun(1380, 190, 70) +
    `<path d='M0 560 C140 420 300 330 420 330 C540 330 640 430 760 560Z' fill='#7aa86b'/>` +
    `<g>${Array.from({ length: 14 }, (_, i) => `<rect x='${70 + (i % 7) * 70}' y='${430 + Math.floor(i / 7) * 60 - Math.max(0, 3 - Math.abs(i % 7 - 3)) * 20}' width='54' height='48' fill='${['#ecba53', '#d9806a', '#8fb6c9', '#f1d9a8', '#5b7fa8', '#e6a26b', '#fff'][i % 7]}'/>`).join('')}</g>` +
    `<g transform='translate(404 230)'><rect x='0' y='30' width='34' height='110' fill='#fff'/><path d='M-10 30 L44 30 L17 0Z' fill='#2e4869'/><rect x='6' y='50' width='22' height='14' fill='#ecba53'/><rect y='70' x='0' width='34' height='8' fill='#2e4869'/></g>` +
    `<g transform='translate(1080 360)' fill='none' stroke='#2e4869' stroke-width='10'><circle r='200'/><circle r='26' fill='#2e4869'/>${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<line x1='0' y1='0' x2='${(Math.cos(a) * 200).toFixed(1)}' y2='${(Math.sin(a) * 200).toFixed(1)}' stroke-width='5'/><circle cx='${(Math.cos(a) * 200).toFixed(1)}' cy='${(Math.sin(a) * 200).toFixed(1)}' r='16' fill='${i % 2 ? '#ecba53' : '#d9806a'}' stroke='none'/>` }).join('')}<path d='M-110 380 L0 0 L110 380' stroke-width='16'/></g>` +
    `<rect y='740' width='${W}' height='30' fill='#c9b99a'/><g fill='#2e4869'>${Array.from({ length: 20 }, (_, i) => `<rect x='${i * 82 + 20}' y='712' width='10' height='30'/>`).join('')}</g><rect y='712' width='${W}' height='8' fill='#2e4869'/>` +
    `<rect y='770' width='${W}' height='300' fill='#6f8f8a'/><path d='M0 840 q120 -18 240 0 t240 0 t240 0 t240 0 t240 0 t240 0 t240 0' stroke='#cfe3dd' stroke-width='5' fill='none' opacity='.5'/>`,

  // Quito: volcán Pichincha, Virgen del Panecillo y torres de la Basílica
  quito: () =>
    sky('#8fb9de', '#eef3f8') +
    `<path d='M0 520 L300 260 L470 380 L700 160 L980 420 L1200 300 L1600 520 V1067 H0Z' fill='#7b93ac'/><path d='M650 210 L700 160 L760 220 L730 210 L700 230Z' fill='#fff'/>` +
    `<path d='M0 640 C300 560 600 600 900 560 C1200 520 1400 600 1600 580 V1067 H0Z' fill='#6c9a63'/>` +
    `<g fill='#3d4f63'><rect x='300' y='340' width='70' height='330'/><rect x='420' y='340' width='70' height='330'/><path d='M300 340 L335 250 L370 340Z'/><path d='M420 340 L455 250 L490 340Z'/><rect x='360' y='430' width='70' height='240'/><path d='M360 430 L395 380 L430 430Z'/><circle cx='395' cy='520' r='22' fill='#ecba53'/></g>` +
    `<path d='M980 600 C1060 520 1200 520 1280 600Z' fill='#5a8a53'/><g transform='translate(1130 330)' fill='#e9eef2'><path d='M-10 0 C-30 60 -40 160 -60 220 L60 220 C40 160 30 60 10 0Z'/><circle cy='-12' r='20'/><path d='M-14 30 L-90 10 L-80 0 L-10 14Z'/><path d='M14 30 L90 10 L80 0 L10 14Z'/></g>` +
    `<g>${Array.from({ length: 18 }, (_, i) => `<rect x='${i * 92}' y='${720 + (i % 3) * 30}' width='80' height='${360}' fill='${['#f1e4cf', '#e9d2b2', '#fff3e0'][i % 3]}'/><rect x='${i * 92 + 18}' y='${750 + (i % 3) * 30}' width='16' height='26' fill='#5b7fa8'/><rect x='${i * 92 + 46}' y='${750 + (i % 3) * 30}' width='16' height='26' fill='#5b7fa8'/><path d='M${i * 92 - 6} ${722 + (i % 3) * 30} L${i * 92 + 40} ${690 + (i % 3) * 30} L${i * 92 + 86} ${722 + (i % 3) * 30}Z' fill='#c46a4d'/>`).join('')}</g>`,

  // Nueva York: skyline con Empire State y Estatua de la Libertad
  nuevaYork: () =>
    sky('#88b8e3', '#f0f5fb') +
    cloud(240, 180) +
    `<g fill='#516f92'>${[
      [80, 420, 120], [210, 360, 90], [310, 470, 110], [430, 300, 80], [520, 400, 110], [1000, 380, 100], [1110, 300, 90], [1210, 430, 120], [1340, 350, 100], [1450, 460, 140],
    ]
      .map(([x, t, w]) => `<rect x='${x}' y='${t}' width='${w}' height='${760 - t}'/>`)
      .join('')}</g>` +
    `<g fill='#2e4869'><rect x='700' y='300' width='200' height='460'/><rect x='730' y='220' width='140' height='90'/><rect x='760' y='150' width='80' height='80'/><rect x='785' y='70' width='30' height='90'/><rect x='797' y='20' width='6' height='60'/></g>` +
    `<g fill='#ecba53' opacity='.7'>${Array.from({ length: 24 }, (_, i) => `<rect x='${720 + (i % 6) * 28}' y='${330 + Math.floor(i / 6) * 90}' width='12' height='40'/>`).join('')}</g>` +
    sea(760, '#3d7fb0', '#dcecf7') +
    `<g transform='translate(1300 520)' fill='#5fa39a'><rect x='-60' y='320' width='120' height='60'/><rect x='-36' y='220' width='72' height='110'/><path d='M-26 220 C-30 130 -20 60 0 40 C20 60 30 130 26 220Z'/><circle cy='24' r='22'/><path d='M-20 6 L-34 -20 M0 0 L0 -28 M20 6 L34 -20' stroke='#5fa39a' stroke-width='8'/><path d='M16 60 L52 -40 L66 -36 L30 70Z'/><path d='M46 -40 C40 -70 70 -80 66 -46Z' fill='#ecba53'/></g>`,

  // Miami: palmeras, edificio art déco y playa
  miami: () =>
    sky('#59bde4', '#fbe6cf') +
    sun(1260, 260, 95, '#ffb36b') +
    `<g transform='translate(600 280)'><rect width='420' height='460' fill='#f6d2c4'/><rect x='150' y='-80' width='120' height='90' fill='#9fd7d0'/><rect x='-10' y='0' width='440' height='24' fill='#9fd7d0'/>${[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((k) => `<rect x='${40 + k * 96}' y='${70 + r * 96}' width='56' height='52' fill='#2e7d9a' opacity='.75'/>`).join('')).join('')}<rect x='0' y='200' width='420' height='12' fill='#9fd7d0'/></g>` +
    sea(740, '#25a9c4', '#ecfcff') +
    `<path d='M0 860 C500 820 1100 860 1600 820 V1067 H0Z' fill='#f7e7c6'/>` +
    palm(300, 900, 1.2, '#1c7a55') +
    palm(1280, 900, 1, '#23865d'),

  // París: torre Eiffel
  paris: () =>
    sky('#e9b9a3', '#f7e8da') +
    sun(1180, 330, 110, '#ffcf8a') +
    `<g fill='#cfa79a' opacity='.8'>${Array.from({ length: 16 }, (_, i) => `<rect x='${i * 100}' y='${700 - (i % 4) * 30}' width='96' height='400'/>`).join('')}</g>` +
    `<g transform='translate(800 120)' fill='#2e4869'><path d='M-6 0 L6 0 L14 120 L-14 120Z'/><rect x='-30' y='118' width='60' height='14'/><path d='M-26 132 L26 132 L60 420 L-60 420Z'/><rect x='-80' y='414' width='160' height='20'/><path d='M-74 434 L74 434 L200 860 L120 860 C100 760 60 700 0 690 C-60 700 -100 760 -120 860 L-200 860Z'/></g>` +
    `<rect y='860' width='${W}' height='210' fill='#8aa87a'/>`,

  // Berlín: Puerta de Brandeburgo
  berlin: () =>
    sky('#a9c6e2', '#f2f0ea') +
    cloud(220, 200) +
    cloud(1200, 160, 0.9) +
    `<g transform='translate(380 250)' fill='#d8c9a8'><rect x='0' y='120' width='840' height='60'/><rect x='-20' y='100' width='880' height='30' fill='#cbb993'/><path d='M260 100 L420 40 L580 100Z' fill='#cbb993'/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x='${30 + i * 150}' y='180' width='50' height='480'/>`).join('')}<rect x='-20' y='650' width='880' height='40' fill='#cbb993'/><g fill='#3d6b5b' transform='translate(420 40)'><path d='M-80 0 L-60 -60 L60 -60 L80 0Z'/><path d='M-50 -60 C-60 -110 -20 -130 0 -120 C20 -130 60 -110 50 -60Z'/><rect x='-4' y='-170' width='8' height='60'/></g></g>` +
    `<rect y='940' width='${W}' height='130' fill='#b5ab98'/>`,


  // Bajo el agua: arrecife, peces y lobo marino (snorkel)
  underwater: () =>
    `<defs><linearGradient id='u' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#4fb3c8'/><stop offset='1' stop-color='#14506b'/></linearGradient></defs><rect width='${W}' height='${H}' fill='url(#u)'/>` +
    `<g fill='#fff' opacity='.18'><path d='M300 0 L380 0 L200 700 L120 700Z'/><path d='M800 0 L860 0 L760 640 L700 640Z'/><path d='M1200 0 L1270 0 L1350 680 L1280 680Z'/></g>` +
    `<path d='M0 880 C200 820 300 900 520 860 S900 820 1100 880 1450 840 1600 870 V1067 H0Z' fill='#e6d3a3'/>` +
    `<g><path d='M180 880 C170 760 220 700 200 620 M200 760 C240 720 280 700 300 640 M190 800 C150 760 120 720 110 660' stroke='#ef7d6a' stroke-width='26' fill='none' stroke-linecap='round'/><circle cx='1180' cy='840' r='70' fill='#f2b33d'/><circle cx='1260' cy='860' r='50' fill='#e65f7a'/><path d='M1380 880 C1370 780 1400 720 1390 660 M1390 780 C1430 750 1450 720 1460 680' stroke='#7fd1a8' stroke-width='22' fill='none' stroke-linecap='round'/></g>` +
    [[520, 380, 1], [640, 460, 0.8], [980, 300, 0.9], [1080, 400, 0.7]].map(([x, y, k]) => `<g transform='translate(${x} ${y}) scale(${k})'><ellipse cx='0' cy='0' rx='60' ry='30' fill='#ffc94d'/><path d='M55 0 L100 -30 L100 30Z' fill='#ffc94d'/><circle cx='-30' cy='-6' r='7' fill='#1a2b40'/><path d='M-5 -28 V28' stroke='#1a2b40' stroke-width='8' opacity='.5'/></g>`).join('') +
    `<g transform='translate(760 620)'><path d='M-260 30 C-180 -60 40 -80 180 -20 C230 0 260 30 240 50 C160 40 60 60 -60 70 C-160 78 -230 70 -260 30Z' fill='#5c4632'/><circle cx='190' cy='0' r='8' fill='#111'/><path d='M-60 60 L-120 140 L-20 80Z M60 52 L40 130 L110 60Z' fill='#4a3826'/></g>`,

  // Selva: capuchino en una rama y tirolesa al fondo
  jungle: () =>
    sky('#bfe3c9', '#eef6ec') +
    `<path d='M0 520 C200 440 360 520 560 460 S940 420 1100 480 1440 440 1600 480 V1067 H0Z' fill='#5c9a6b'/><path d='M0 700 C260 640 420 720 700 660 S1200 640 1600 700 V1067 H0Z' fill='#2f6b4b'/>` +
    `<path d='M0 180 L1600 360' stroke='#5a4630' stroke-width='5'/><g transform='translate(980 266)'><path d='M0 0 V60' stroke='#5a4630' stroke-width='5'/><circle cx='0' cy='80' r='22' fill='#ecba53'/><rect x='-24' y='100' width='48' height='70' rx='18' fill='#e05a4f'/></g>` +
    `<path d='M0 820 C300 780 600 800 900 760' stroke='#6b4a2c' stroke-width='46' fill='none' stroke-linecap='round'/>` +
    `<g transform='translate(520 700)'><ellipse cx='0' cy='40' rx='80' ry='70' fill='#2b2420'/><circle cx='-10' cy='-60' r='58' fill='#2b2420'/><circle cx='-10' cy='-52' r='40' fill='#f1dcc0'/><circle cx='-26' cy='-58' r='6' fill='#111'/><circle cx='6' cy='-58' r='6' fill='#111'/><path d='M-24 -32 Q-10 -24 4 -32' stroke='#111' stroke-width='4' fill='none'/><path d='M70 60 C160 80 200 0 150 -40' stroke='#2b2420' stroke-width='18' fill='none' stroke-linecap='round'/></g>` +
    `<g fill='#1f5a46'><path d='M1300 1067 C1280 820 1360 700 1420 640 C1400 760 1440 900 1460 1067Z'/><path d='M1460 1067 C1500 860 1560 760 1600 720 V1067Z'/></g>`,

  // Buggies por camino de tierra entre palmeras
  buggy: () =>
    sky('#9fd0ec', '#fdf4dc') + sun(1300, 200, 80) +
    `<path d='M0 620 C300 580 700 640 1000 600 S1400 580 1600 610 V1067 H0Z' fill='#7cb36a'/><path d='M500 1067 C620 900 760 760 820 620 L900 620 C900 780 1000 920 1200 1067Z' fill='#d9a96a'/>` +
    palm(140, 760, 1) + palm(1380, 760, 0.9) +
    `<g transform='translate(820 790)'><rect x='-170' y='-20' width='340' height='70' rx='18' fill='#e05a4f'/><path d='M-120 -20 L-80 -120 L100 -120 L140 -20' fill='none' stroke='#1a2b40' stroke-width='14'/><circle cx='-110' cy='60' r='58' fill='#1a2b40'/><circle cx='-110' cy='60' r='24' fill='#9aa7b6'/><circle cx='120' cy='60' r='58' fill='#1a2b40'/><circle cx='120' cy='60' r='24' fill='#9aa7b6'/><circle cx='-20' cy='-80' r='26' fill='#ecba53'/><circle cx='50' cy='-80' r='26' fill='#fff'/></g>` +
    `<g fill='#c79a5c' opacity='.6'><circle cx='560' cy='900' r='40'/><circle cx='500' cy='860' r='28'/><circle cx='460' cy='920' r='34'/></g>`,

  // Espectáculo: escenario con luces y acróbata
  stage: () =>
    `<rect width='${W}' height='${H}' fill='#141c2b'/>` +
    `<g opacity='.5'><path d='M300 0 L420 0 L760 860 L520 860Z' fill='#5a7dff'/><path d='M1300 0 L1180 0 L840 860 L1080 860Z' fill='#ff5a8a'/><path d='M760 0 L840 0 L920 860 L680 860Z' fill='#ecba53'/></g>` +
    `<rect y='860' width='${W}' height='207' fill='#2a3346'/><rect y='850' width='${W}' height='20' fill='#ecba53'/>` +
    `<g transform='translate(800 560)' fill='#0b0f18'><circle cx='0' cy='-200' r='34'/><path d='M-20 -160 L20 -160 L30 20 L-30 20Z'/><path d='M-20 -150 L-160 -260 M20 -150 L160 -260' stroke='#0b0f18' stroke-width='22' stroke-linecap='round'/><path d='M-20 20 L-70 250 M20 20 L70 250' stroke='#0b0f18' stroke-width='26' stroke-linecap='round'/></g>` +
    [[200, 980], [420, 1000], [640, 990], [980, 995], [1200, 985], [1420, 1000]].map(([x, y]) => `<circle cx='${x}' cy='${y}' r='46' fill='#0b0f18'/>`).join(''),

  // Montaña y lago genérico
  generic: () => sky('#8fb9de', '#eef3f8') + sun(1250, 240) + `<path d='M0 700 L400 380 L700 600 L1000 300 L1600 700 V1067 H0Z' fill='#5b7fa8'/>` + sea(820, '#2e4869', '#9fb9d4'),
}

const BY_ID = {
  v2zzn6tyOOc: 'galapagos',
  m_jJUYBIiiM: 'galapagosPlaya',
  rhHIEtBPD5A: 'panama',
  fQDV4mceYXw: 'casco',
  'J6a-Q_uGv2A': 'canal',
  NbIVfb70JjI: 'sanBlas',
  m4i5Wyn4E8o: 'puntaCana',
  hh8PbW3Sizg: 'puntaCana',
  a4008DUFff4: 'sanBlas',
  lZ79PV2ydUs: 'guayaquil',
  IUwpdJVM4Fc: 'quito',
  ViE8XOyiqaM: 'nuevaYork',
  txZsxZJNxnw: 'miami',
  FhjNV9wZxz0: 'paris',
  IcmGaPQtlFI: 'berlin',
  JG6SxlRXb7E: 'underwater',
  '7AmBaTymwJg': 'underwater',
  '3sgqcVjApzg': 'jungle',
  mHMAfhfwXFw: 'jungle',
  '5hgAAie4Pd8': 'buggy',
  '0aDTe0v8zfE': 'puntaCana',
  '9oS1vdjLAZA': 'stage',
  '8v8-m2HmAKk': 'casco',
  V2LrRxmGdJQ: 'guayaquil',
  rUXh5USKfUQ: 'guayaquil',
  i60SDxshrzw: 'puntaCana',
  '6sLKzUzDY9Y': 'galapagosPlaya',
  GZ9BpYyoys4: 'puntaCana',
  iw7gOkFLNI0: 'guayaquil',
  X0Osf55s5yk: 'quito',
  MUiv880yORo: 'casco',
  jCEpN62oWL4: 'guayaquil',
  'd5sQyDbSe-E': 'puntaCana',
  jPzHXooEk8U: 'panama',
  dKkROrbWBwY: 'underwater',
  bZg_EjTYMTM: 'guayaquil',
  '8X9hIsmjnDU': 'puntaCana',
}

const cache = {}
export function sceneFor(id) {
  const key = BY_ID[id] || 'generic'
  if (!cache[key]) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='xMidYMid slice'>${SCENES[key]()}</svg>`
    cache[key] = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  }
  return cache[key]
}
