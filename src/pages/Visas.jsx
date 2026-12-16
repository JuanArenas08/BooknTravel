import { AirplaneTilt, ArrowRight, Bank, Briefcase, ChatsCircle, Clock, GraduationCap, Info, Prohibit, Receipt, Storefront, Tag, UsersThree, VideoCamera, Wallet } from '../components/Icons/index.jsx'
import FeeChart from '../components/FeeChart/FeeChart.jsx'
import { VISA_FLAG } from '../components/Art/Flags.jsx'
import { IMAGES, smaller } from '../data/images.js'
import { whatsappLink } from '../data/site.js'
import Button from '../components/Button/Button.jsx'
import VisaPicker from '../components/VisaPicker/VisaPicker.jsx'
import VisaForm from '../components/Forms/VisaForm.jsx'
import { PageHero } from '../components/ui/Blocks.jsx'
import { CONSULTA, publishedVisas } from '../data/visas.js'
import SmartImage from '../components/ui/SmartImage.jsx'
import HeroPhotos from '../components/HeroPhotos/HeroPhotos.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'
import './visas.css'

const PLACES = { americana: 'Estados Unidos', esta: 'Estados Unidos', schengen: 'Espacio Schengen', alemania: 'Alemania' }

export default function Visas() {
  usePageMeta({
    title: 'Asesoría de visas | Book&Travel Guayaquil',
    description: 'Asesoría para visa americana B1/B2, ESTA, Schengen y Alemania. Consulta personalizada desde $20 y 50% de descuento para estudiantes.',
  })
  const visas = publishedVisas()
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Visas' }]}
        aside={<HeroPhotos main={IMAGES.peopleAeropuerto} side={IMAGES.peoplePasaporte} chip="Estudiantes: 50% en asesoría de visas" />}
        title="Tu próximo destino comienza con una visa."
        lead="Te brindamos asesoría personalizada durante el proceso de solicitud de tu visa, orientándote con los requisitos, documentación y preparación necesaria para cada destino."
      >
        <Button href="#solicitud" variant="primary">
          Solicitar asesoría
        </Button>
        <Button href="#consulta" variant="ghost-light">
          Consulta personalizada
        </Button>
      </PageHero>

      <section className="section" aria-labelledby="servicios-visa">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 id="servicios-visa">Elige tu asesoría.</h2>
            <p>Toca una tarjeta para darle la vuelta.</p>
          </div>
          <VisaPicker
            items={[
              ...visas.map((v) => ({
                slug: v.slug,
                name: v.code === 'USA' ? 'Visa americana' : v.name,
                to: `/visas/${v.slug}`,
                flag: VISA_FLAG[v.slug],
                image: v.image && smaller(v.image, 700),
                place: PLACES[v.slug],
                general: v.general,
                student: v.student,
              })),
              { slug: 'consulta', name: 'Consulta personalizada', to: '/visas#consulta', flag: 'GYE', image: smaller(IMAGES.guayaquil, 700), place: 'Oficina o virtual', general: CONSULTA.general, student: CONSULTA.student },
            ]}
          />
        </div>
      </section>

      {/* Tarifas (§5.1) como gráfico de barras */}
      <section className="section section--tint" id="estudiantes" aria-labelledby="tarifas-title">
        <div className="wrap fees2">
          <div className="fees2__copy">
            <h2 id="tarifas-title">Tarifas de asesoría.</h2>
            <ul className="fees2__facts">
              <li>
                <Receipt size={24} weight="duotone" aria-hidden="true" /> Precio por solicitante, en dólares.
              </li>
              <li>
                <GraduationCap size={24} weight="duotone" aria-hidden="true" /> Estudiantes pagan la mitad.
              </li>
              <li>
                <Bank size={24} weight="duotone" aria-hidden="true" /> Tasas consulares, aparte.
              </li>
            </ul>
            <figure className="fees2__photo">
              <SmartImage src={smaller(IMAGES.peopleEstudiantes, 800).src} alt={IMAGES.peopleEstudiantes.alt} className="fees2__img" loading="lazy" />
              <figcaption>
                <b>50%</b> para estudiantes con matrícula vigente
              </figcaption>
            </figure>
            <p className="fees2__small">El 50% es solo para el estudiante activo, con certificado de matrícula vigente. No aplica a acompañantes, tasas externas, paquetes ni seguros.</p>
          </div>
          <FeeChart rows={[CONSULTA, ...visas]} />
        </div>
      </section>

      {/* Consulta personalizada (§5.2) */}
      <section className="section" id="consulta" aria-labelledby="consulta-title">
        <div className="wrap cons">
          <div className="cons__ticket on-blue">
            <span className="cons__tag">
              <ChatsCircle size={18} weight="fill" aria-hidden="true" /> Antes de decidir
            </span>
            <h2 id="consulta-title">{CONSULTA.name}</h2>
            <p className="cons__lead">Revisamos tu caso y te decimos qué te conviene.</p>
            <div className="cons__prices">
              <p>
                <span className="tabular">${CONSULTA.general}</span>
                <small>general</small>
              </p>
              <p className="cons__stu">
                <span className="tabular">${CONSULTA.student}</span>
                <small>estudiante</small>
              </p>
            </div>
            <div className="cons__modes">
              <span>
                <Storefront size={20} weight="duotone" aria-hidden="true" /> En oficina
              </span>
              <span>
                <VideoCamera size={20} weight="duotone" aria-hidden="true" /> Virtual
              </span>
            </div>
            <Button href={whatsappLink('¡Hola, Book&Travel! Quiero agendar una consulta personalizada.')} variant="primary">
              Agendar por WhatsApp
            </Button>
          </div>

          <div className="cons__body">
            <h3>Analizamos tu perfil</h3>
            <ul className="cons__profile">
              {[
                [Briefcase, 'Laboral'],
                [Wallet, 'Económico'],
                [UsersThree, 'Familiar'],
                [AirplaneTilt, 'Migratorio'],
              ].map(([Icon, t]) => (
                <li key={t}>
                  <Icon size={30} weight="duotone" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="cons__result">
              <ArrowRight size={20} weight="bold" aria-hidden="true" /> Recibes un análisis orientativo de viabilidad, requisitos, costos y recomendaciones.
            </p>
            <h3>Condiciones</h3>
            <ul className="cons__terms">
              {[
                [Receipt, 'Pago previo con factura.'],
                [Clock, 'Sin tiempo límite: resolvemos tus dudas.'],
                [Tag, 'Si contratas la asesoría completa en el mismo mes calendario, para el mismo solicitante, te descontamos la consulta.'],
                [Prohibit, 'No reembolsable una vez realizada, sin perjuicio de tus derechos legales.'],
                [Info, 'La información general sobre visas no tiene costo.'],
              ].map(([Icon, t]) => (
                <li key={t}>
                  <Icon size={22} weight="duotone" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--tint" id="solicitud" aria-label="Formulario de asesoría">
        <div className="wrap form-layout">
          <div>
            <h2>¿Cómo funciona?</h2>
            <ol className="steps">
              <li>Elige tu servicio y envíanos tus datos o escríbenos por WhatsApp.</li>
              <li>Un asesor revisa tu perfil y te explica condiciones y honorarios.</li>
              <li>Realizas el pago y empezamos la gestión según el servicio.</li>
              <li>Te acompañamos con seguimiento hasta el resultado oficial.</li>
            </ol>
            <p className="fine">No garantizamos la aprobación: la decisión es exclusiva de la autoridad consular.</p>
          </div>
          <VisaForm />
        </div>
      </section>
    </>
  )
}
