// Despide la bienvenida de index.html cuando la página ya está dibujada debajo.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

let started = false

export async function endIntro() {
  const intro = document.getElementById('intro')
  if (started || !intro) return
  started = true

  if (document.documentElement.classList.contains('intro')) {
    // Deja terminar la llegada del avión y del nombre; el aviso de espera es un ciclo sin fin.
    const arrival = (intro.getAnimations?.({ subtree: true }) ?? [])
      .filter((animation) => !animation.effect.target.closest('.intro-wait'))
    await Promise.race([Promise.allSettled(arrival.map((animation) => animation.finished)), wait(2500)])
    await wait(100)
    intro.classList.add('is-leaving')
    await wait(700)
  }
  intro.remove()
  document.documentElement.classList.remove('intro')
}
