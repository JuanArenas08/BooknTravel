import AnimatedScene from './AnimatedScene.jsx'
import './ResortScene.css'

const DEEP = 'var(--blue-900)'
const NIGHT = 'var(--blue-700)'
const YELLOW = 'var(--yellow)'
const AMBER = 'var(--yellow-600)'
const PAPER = 'var(--white)'
const MINT = '#c9e8dc'
const GREEN = '#006a56'
const SKY = '#cfe3f3'
const SEA = '#3fa9b5'
const SEA_LIGHT = '#8fd6d8'
const SAND = '#fbe6b8'
const WOOD = '#7d6760'
const WOOD_DARK = '#5d4b47'
const SKIN = '#f2c9a8'
const SKIN_TAN = '#c98d68'

/* La misma costa a cuatro horas del día: el horizonte (y=132) y la orilla (y=184) coinciden de una escena a la otra. */
function Coast({ sky, sea, glint, sand }) {
  return (
    <>
      <path d="M0 0h300v260H0z" fill={sky} />
      <path d="M0 132h300v128H0z" fill={sea} />
      <path d="M22 150h34M118 146h22M214 153h40M78 164h20M176 168h28" stroke={glint} strokeWidth="4" strokeLinecap="round" />
      <path d="M0 178c50-9 100 9 150 0s100-9 150 0v82H0z" fill={glint} />
      <path d="M0 184c50-9 100 9 150 0s100-9 150 0v76H0z" fill={sand} />
    </>
  )
}

function Palm({ x, y, flip, leaf = GREEN, trunk = WOOD }) {
  return (
    <g transform={`translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}`}>
      <path d="M0 0c-2-40 4-74 18-104" fill="none" stroke={trunk} strokeWidth="9" strokeLinecap="round" />
      <g fill={leaf}>
        <path d="M18-106c-16-18-40-16-52 4 20-8 36-8 52-4z" />
        <path d="M18-106c-22-4-40 10-42 34 12-18 26-28 42-34z" />
        <path d="M18-106c-4-22 10-38 32-38-12 10-22 22-32 38z" />
        <path d="M18-106c18-14 42-8 50 14-18-10-34-14-50-14z" />
        <path d="M18-106c20 2 32 18 28 40-6-18-14-30-28-40z" />
      </g>
    </g>
  )
}

/** Nadador apoyado en el borde, con una bebida en la mano. */
function Swimmer({ x, skin, hair, drink, long }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {long && <path d="M-15 192c0-22 30-22 30 0v20h-30z" fill={hair} />}
      <path d="M-20 238c0-20 9-26 20-26s20 6 20 26z" fill={skin} />
      <circle cy="196" r="13" fill={skin} />
      <path d="M-14 195c0-20 28-20 28 0-8-6-20-6-28 0z" fill={hair} />
      <path d="M17 226l12-14" stroke={skin} strokeWidth="7" strokeLinecap="round" />
      <path d="M22 192h16l-3 18H25z" fill={drink} />
      <path d="M32 192l5-10" stroke={PAPER} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

function Friends() {
  return (
    <>
      <Coast sky={SKY} sea={SEA} glint={SEA_LIGHT} sand={SAND} />
      <circle cx="58" cy="48" r="19" fill={YELLOW} />
      <Palm x="262" y="200" flip />
      <path d="M102 120v72M198 120v72" stroke={WOOD} strokeWidth="7" />
      <path d="M108 142h84v8h-84z" fill={WOOD} />
      <path d="M116 142v-13h7v13zM129 142v-17h8v17zM164 142v-15h7v15zM177 142v-11h8v11z" fill={GREEN} />
      <path d="M143 142v-10h14v10z" fill={AMBER} />
      <path d="M92 168h116v26H92z" fill={WOOD_DARK} />
      <path d="M86 162h128v9H86z" fill={PAPER} />
      <path d="M150 72c-22 18-48 32-76 50h152c-28-18-54-32-76-50z" fill={AMBER} />
      <path d="M150 72c-9 16-18 32-22 50M150 72c9 16 18 32 22 50" fill="none" stroke={WOOD} strokeWidth="2.5" />
      <path d="M0 204h300v56H0z" fill={PAPER} />
      <path d="M0 212h300v48H0z" fill={SEA} />
      <g className="resort-scene__bob">
        <Swimmer x={68} skin={SKIN} hair={WOOD_DARK} drink={YELLOW} long />
        <Swimmer x={142} skin={SKIN_TAN} hair={NIGHT} drink={PAPER} />
        <Swimmer x={216} skin={SKIN} hair={AMBER} drink={YELLOW} />
      </g>
      <path d="M0 232q12.5-7 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0 25 0v28H0z" fill={SEA_LIGHT} />
    </>
  )
}

function Family() {
  return (
    <>
      <Coast sky={MINT} sea={SEA} glint={SEA_LIGHT} sand={SAND} />
      <path d="M30 62a10 10 0 0110-10 14 14 0 0127-3 10 10 0 018 19H39a9 9 0 01-9-6z" fill={PAPER} />
      <path d="M118 176l38-112" stroke={DEEP} strokeWidth="1.5" opacity=".55" />
      <g className="resort-scene__kite">
        <path d="M158 58q-16 14-10 26t-8 20" fill="none" stroke={AMBER} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M176 14l20 24-38 22-6-28z" fill={YELLOW} />
        <path d="M176 14l-18 46M152 32l44 6" stroke={DEEP} strokeWidth="2.5" />
      </g>
      <path d="M244 84v130" stroke={PAPER} strokeWidth="6" strokeLinecap="round" />
      <path d="M186 124c4-58 112-58 116 0z" fill={DEEP} />
      <path d="M222 124c2-58 42-58 44 0z" fill={PAPER} />
      {/* Persona adulta con la cometa */}
      <path d="M84 246v-26M102 246v-26" stroke={SKIN_TAN} strokeWidth="10" strokeLinecap="round" />
      <path d="M74 224l3-42c2-14 30-14 32 0l3 42z" fill={DEEP} />
      <path d="M103 184l16-10M82 188l-14 20" stroke={SKIN_TAN} strokeWidth="8" strokeLinecap="round" />
      <circle cx="93" cy="154" r="14" fill={SKIN_TAN} />
      <path d="M78 154c-1-22 31-22 30 0-9-7-21-7-30 0z" fill={NIGHT} />
      {/* Niña de su mano */}
      <path d="M48 246v-12M58 246v-12" stroke={SKIN_TAN} strokeWidth="7" strokeLinecap="round" />
      <path d="M38 238l8-32h14l8 32z" fill={YELLOW} />
      <path d="M58 212l10-4" stroke={SKIN_TAN} strokeWidth="6" strokeLinecap="round" />
      <circle cx="53" cy="194" r="12" fill={SKIN_TAN} />
      <path d="M40 195c-1-20 27-20 26 0-8-6-18-6-26 0z" fill={WOOD_DARK} />
      <circle cx="39" cy="190" r="5" fill={WOOD_DARK} />
      {/* Castillo de arena */}
      <g fill={AMBER}>
        <path d="M172 212h12v6h8v-6h12v6h8v-6h12v36h-52z" />
        <path d="M160 226h8v5h6v-5h8v22h-22zM214 226h8v5h6v-5h8v22h-22z" />
      </g>
      <path d="M190 248v-10a8 8 0 0116 0v10z" fill={WOOD} />
      <path d="M198 218v-28" stroke={WOOD_DARK} strokeWidth="3" strokeLinecap="round" />
      <path d="M199 190l17 6-17 7z" fill={DEEP} />
      <path d="M252 230h24l-4 20h-16z" fill={SEA} />
      <path d="M253 230c2-14 20-14 22 0" fill="none" stroke={DEEP} strokeWidth="2.5" />
    </>
  )
}

function Couple() {
  return (
    <>
      <Coast sky="#fad9a0" sea="#2b8494" glint="#f9dfae" sand="#eccb95" />
      <path d="M0 96c60-12 90 6 150-4s100-10 150 2v38H0z" fill="#f7c878" />
      <clipPath id="resort-horizon"><path d="M0 0h300v132H0z" /></clipPath>
      <g clipPath="url(#resort-horizon)">
        <circle className="resort-scene__sunset" cx="150" cy="118" r="38" fill={PAPER} />
      </g>
      <path d="M114 146h72M126 156h48" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
      <Palm x="34" y="214" leaf={GREEN} trunk={WOOD_DARK} />
      <Palm x="266" y="214" flip leaf={GREEN} trunk={WOOD_DARK} />
      <path d="M52 110Q150 76 248 110" fill="none" stroke={WOOD_DARK} strokeWidth="2" />
      <g fill={YELLOW} stroke={WOOD_DARK} strokeWidth="1.5">
        <circle cx="82" cy="106" r="5" /><circle cx="116" cy="99" r="5" /><circle cx="150" cy="97" r="5" /><circle cx="184" cy="99" r="5" /><circle cx="218" cy="106" r="5" />
      </g>
      {/* Pareja de espaldas, mirando el mar */}
      <path d="M118 226c-2-34 4-46 18-46s18 12 18 46z" fill={DEEP} />
      <path d="M150 226c0-32 2-42 15-42s19 10 19 42z" fill={PAPER} />
      <path d="M128 190c12 10 30 12 46 8" fill="none" stroke={DEEP} strokeWidth="9" strokeLinecap="round" />
      <circle cx="175" cy="198" r="5" fill={SKIN_TAN} />
      <path d="M131 172h10v12h-10z" fill={SKIN_TAN} />
      <circle cx="137" cy="163" r="14" fill={NIGHT} />
      <circle cx="161" cy="168" r="13" fill={WOOD_DARK} />
      <path d="M149 168c0 20 2 28 6 34h14c4-8 5-18 5-34z" fill={WOOD_DARK} />
      <path d="M92 222h116a6 6 0 016 6v8H86v-8a6 6 0 016-6z" fill={PAPER} />
      <path d="M86 236h128v8H86z" fill={WOOD} />
      <path d="M98 244v10M202 244v10" stroke={WOOD_DARK} strokeWidth="7" strokeLinecap="round" />
    </>
  )
}

function Suite() {
  return (
    <>
      <Coast sky={NIGHT} sea="#0c5478" glint="#2f7f9c" sand="#8a7f7c" />
      <circle cx="62" cy="48" r="20" fill={SAND} />
      <circle cx="71" cy="42" r="18" fill={NIGHT} />
      <g fill={PAPER}><circle cx="24" cy="86" r="2" /><circle cx="110" cy="30" r="2" /><circle cx="128" cy="74" r="1.5" /><circle cx="176" cy="26" r="2" /><circle cx="262" cy="30" r="1.5" /><circle cx="94" cy="100" r="1.5" /></g>
      <Palm x="122" y="206" leaf="#1f7a66" trunk={WOOD_DARK} />
      {/* Suite con terraza y piscina propia */}
      <path d="M166 96h134v112H166z" fill={PAPER} />
      <path d="M154 84h146v14H154z" fill={WOOD} />
      <path d="M180 112h120v96H180z" fill={YELLOW} />
      <path d="M180 112h22c2 40-4 70-12 96h-10z" fill={PAPER} />
      <path d="M248 112v96" stroke={WOOD} strokeWidth="5" />
      <path d="M224 112v18" stroke={WOOD_DARK} strokeWidth="2.5" />
      <path d="M212 142c0-18 24-18 24 0z" fill={WOOD_DARK} />
      <path d="M260 180h40v28h-40z" fill={DEEP} />
      <path d="M264 170h36v14h-36z" fill={PAPER} />
      <path d="M0 206h300v54H0z" fill={WOOD} />
      <path d="M0 206h300v6H0z" fill={SAND} />
      <path d="M0 220h172v40H0z" fill={PAPER} />
      <path d="M0 226h164v34H0z" fill={SEA} />
      <path className="resort-scene__glow" d="M20 238h34M76 248h40M112 236h26M34 252h16" stroke={SEA_LIGHT} strokeWidth="4" strokeLinecap="round" />
      {/* Mesa con espumante */}
      <path d="M196 216h60v7h-60z" fill={PAPER} />
      <path d="M226 223v24M212 248h28" stroke={PAPER} strokeWidth="5" strokeLinecap="round" />
      <path d="M216 190l7-14 7 5-6 14z" fill={GREEN} />
      <path d="M202 192h24l-4 24h-16z" fill={SEA_LIGHT} />
      <path d="M236 194h10l-2 11h-6z" fill={SAND} />
      <path d="M241 205v10M237 215h8" stroke={DEEP} strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

const SCENES = { adultos: Friends, familiar: Family, pareja: Couple, premium: Suite }

/** Ilustración decorativa de un estilo de resort. */
export default function ResortScene({ name }) {
  const Scene = SCENES[name]
  if (!Scene) return null
  return (
    <AnimatedScene viewBox="0 0 300 260" preserveAspectRatio="xMidYMax slice" className="resort-scene">
      <Scene />
    </AnimatedScene>
  )
}
