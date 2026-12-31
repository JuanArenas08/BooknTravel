const countries = { ec: 'Ecuador', pa: 'Panamá', do: 'República Dominicana' }

export default function CountryFlag({ code, width = 36, decorative = false, priority = 'auto' }) {
  return (
    <img src={import.meta.env.BASE_URL + 'flags/' + code + '.svg'}
      width={width} height={width * .75} fetchPriority={priority}
      alt={decorative ? '' : countries[code]} />
  )
}
