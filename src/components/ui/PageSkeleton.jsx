import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'

// Esqueleto de página (Material UI) mientras se descarga cada sección del sitio.
export default function PageSkeleton() {
  const tone = { bgcolor: 'rgba(46,72,105,0.12)' }
  return (
    <div role="status" aria-live="polite" aria-label="Cargando página">
      <div style={{ background: 'var(--blue)', padding: 'clamp(3rem,7vw,6rem) 0' }}>
        <div className="wrap">
          <Stack spacing={2}>
            <Skeleton variant="text" width="45%" height={72} sx={{ bgcolor: 'rgba(255,255,255,0.14)' }} />
            <Skeleton variant="text" width="65%" height={28} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
            <Skeleton variant="rounded" width={220} height={52} sx={{ bgcolor: 'rgba(236,186,83,0.35)', borderRadius: '999px' }} />
          </Stack>
        </div>
      </div>
      <div className="wrap" style={{ padding: '4rem 0' }}>
        <Skeleton variant="text" width="35%" height={52} sx={tone} />
        <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', marginTop: '1.5rem' }}>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} variant="rounded" height={280} sx={{ ...tone, borderRadius: '20px' }} />
          ))}
        </div>
      </div>
    </div>
  )
}
