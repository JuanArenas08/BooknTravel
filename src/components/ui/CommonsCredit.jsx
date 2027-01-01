/** Crédito que exigen las licencias Creative Commons, con enlace a la foto y a la licencia. */
export default function CommonsCredit({ photo: { commons } }) {
  return (
    <>
      foto de <a href={commons.page} target="_blank" rel="noreferrer">{commons.author}</a>
      {' · '}<a href={`https://creativecommons.org/licenses/${commons.license}/`} target="_blank" rel="noreferrer">
        CC {commons.license.replace('/', ' ').toUpperCase()}
      </a>
    </>
  )
}
