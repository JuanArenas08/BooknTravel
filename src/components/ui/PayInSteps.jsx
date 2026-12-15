import { Car, FileCheck2, Wallet } from '../Icons/index.jsx'

// «Reserva hoy y paga poco a poco» (§6.4). No publica monto fijo de abono.
export default function PayInSteps({ withTransfer = true }) {
  return (
    <section className="section" aria-labelledby="pagos-title">
      <div className="wrap pay">
        <div>
          <h2 id="pagos-title">Reserva hoy y paga poco a poco.</h2>
          <ol className="pay__steps">
            <li>
              <strong>Realiza tu abono inicial.</strong>
              <span>El monto depende de tu cotización.</span>
            </li>
            <li>
              <strong>Paga a tu ritmo.</strong>
              <span>Abona cuando te convenga.</span>
            </li>
            <li>
              <strong>Completa el saldo.</strong>
              <span>Hasta 30 días antes de viajar, salvo condiciones particulares.</span>
            </li>
          </ol>
        </div>
        <ul className="pay__perks">
          <li>
            <FileCheck2 size={22} aria-hidden="true" />
            <span>Factura y contrato en todos los paquetes.</span>
          </li>
          <li>
            <Wallet size={22} aria-hidden="true" />
            <span>Opcionales sujetos a disponibilidad y con costo adicional.</span>
          </li>
          {withTransfer && (
            <li>
              <Car size={22} aria-hidden="true" />
              <span>Traslado casa, aeropuerto de Guayaquil, casa incluido si vives en Guayaquil, Durán o Samborondón.</span>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}
