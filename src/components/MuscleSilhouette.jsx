// SVG body silhouette with muscle highlights
// muscles prop: array of 'chest'|'shoulders'|'triceps'|'biceps'|'back'|'quads'|'glutes'|'core'

const COLORS = {
  primary: '#f97316',   // orange-500
  secondary: '#fcd34d', // amber-300
  base: '#374151',      // gray-700
  skin: '#1f2937',      // gray-800
}

export default function MuscleSilhouette({ muscles = [], side = 'front' }) {
  const active = (m) => muscles.includes(m) ? COLORS.primary : COLORS.base

  if (side === 'back') {
    return (
      <svg viewBox="0 0 100 200" className="w-24 h-auto" fill="none">
        {/* torso outline */}
        <ellipse cx="50" cy="60" rx="22" ry="30" fill={COLORS.skin} />
        {/* head */}
        <ellipse cx="50" cy="18" rx="12" ry="14" fill={COLORS.skin} />
        {/* neck */}
        <rect x="45" y="30" width="10" height="8" fill={COLORS.skin} />
        {/* upper arms */}
        <rect x="22" y="58" width="9" height="28" rx="4" fill={COLORS.skin} />
        <rect x="69" y="58" width="9" height="28" rx="4" fill={COLORS.skin} />
        {/* lower arms */}
        <rect x="23" y="86" width="8" height="22" rx="4" fill={COLORS.skin} />
        <rect x="69" y="86" width="8" height="22" rx="4" fill={COLORS.skin} />
        {/* legs */}
        <rect x="34" y="110" width="14" height="50" rx="6" fill={COLORS.skin} />
        <rect x="52" y="110" width="14" height="50" rx="6" fill={COLORS.skin} />
        {/* lower legs */}
        <rect x="34" y="158" width="13" height="30" rx="5" fill={COLORS.skin} />
        <rect x="53" y="158" width="13" height="30" rx="5" fill={COLORS.skin} />

        {/* BACK muscles */}
        <ellipse cx="50" cy="58" rx="18" ry="22" fill={active('back')} opacity="0.8" />
        {/* trap detail */}
        <ellipse cx="50" cy="42" rx="12" ry="8" fill={active('back')} opacity="0.6" />

        {/* glutes */}
        <ellipse cx="42" cy="108" rx="10" ry="10" fill={active('glutes')} opacity="0.8" />
        <ellipse cx="58" cy="108" rx="10" ry="10" fill={active('glutes')} opacity="0.8" />

        {/* hamstrings (back of quads) */}
        <rect x="35" y="118" width="13" height="35" rx="5" fill={active('quads')} opacity="0.6" />
        <rect x="52" y="118" width="13" height="35" rx="5" fill={active('quads')} opacity="0.6" />

        {/* triceps */}
        <rect x="22" y="62" width="9" height="20" rx="4" fill={active('triceps')} opacity="0.8" />
        <rect x="69" y="62" width="9" height="20" rx="4" fill={active('triceps')} opacity="0.8" />

        {/* shoulders (rear delt) */}
        <ellipse cx="28" cy="58" rx="8" ry="7" fill={active('shoulders')} opacity="0.8" />
        <ellipse cx="72" cy="58" rx="8" ry="7" fill={active('shoulders')} opacity="0.8" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 100 200" className="w-24 h-auto" fill="none">
      {/* body base */}
      <ellipse cx="50" cy="60" rx="22" ry="30" fill={COLORS.skin} />
      {/* head */}
      <ellipse cx="50" cy="18" rx="12" ry="14" fill={COLORS.skin} />
      {/* neck */}
      <rect x="45" y="30" width="10" height="8" fill={COLORS.skin} />
      {/* upper arms */}
      <rect x="22" y="58" width="9" height="28" rx="4" fill={COLORS.skin} />
      <rect x="69" y="58" width="9" height="28" rx="4" fill={COLORS.skin} />
      {/* lower arms */}
      <rect x="23" y="86" width="8" height="22" rx="4" fill={COLORS.skin} />
      <rect x="69" y="86" width="8" height="22" rx="4" fill={COLORS.skin} />
      {/* legs */}
      <rect x="34" y="110" width="14" height="50" rx="6" fill={COLORS.skin} />
      <rect x="52" y="110" width="14" height="50" rx="6" fill={COLORS.skin} />
      <rect x="34" y="158" width="13" height="30" rx="5" fill={COLORS.skin} />
      <rect x="53" y="158" width="13" height="30" rx="5" fill={COLORS.skin} />

      {/* CHEST */}
      <ellipse cx="44" cy="58" rx="10" ry="10" fill={active('chest')} opacity="0.85" />
      <ellipse cx="56" cy="58" rx="10" ry="10" fill={active('chest')} opacity="0.85" />

      {/* SHOULDERS */}
      <ellipse cx="28" cy="56" rx="8" ry="7" fill={active('shoulders')} opacity="0.85" />
      <ellipse cx="72" cy="56" rx="8" ry="7" fill={active('shoulders')} opacity="0.85" />

      {/* BICEPS */}
      <rect x="22" y="62" width="9" height="16" rx="4" fill={active('biceps')} opacity="0.85" />
      <rect x="69" y="62" width="9" height="16" rx="4" fill={active('biceps')} opacity="0.85" />

      {/* TRICEPS (side of arm) */}
      <rect x="22" y="68" width="7" height="14" rx="3" fill={active('triceps')} opacity="0.7" />
      <rect x="71" y="68" width="7" height="14" rx="3" fill={active('triceps')} opacity="0.7" />

      {/* BACK (slight show on front) */}
      <rect x="30" y="48" width="40" height="38" rx="6" fill={active('back')} opacity="0.4" />

      {/* CORE / ABS */}
      <rect x="43" y="72" width="14" height="26" rx="4" fill={active('core')} opacity="0.85" />
      {/* ab lines */}
      {muscles.includes('core') && (
        <>
          <line x1="50" y1="76" x2="50" y2="96" stroke="#fff" strokeWidth="1" opacity="0.3" />
          <line x1="43" y1="80" x2="57" y2="80" stroke="#fff" strokeWidth="0.8" opacity="0.3" />
          <line x1="43" y1="86" x2="57" y2="86" stroke="#fff" strokeWidth="0.8" opacity="0.3" />
          <line x1="43" y1="92" x2="57" y2="92" stroke="#fff" strokeWidth="0.8" opacity="0.3" />
        </>
      )}

      {/* QUADS */}
      <rect x="34" y="112" width="13" height="40" rx="5" fill={active('quads')} opacity="0.85" />
      <rect x="53" y="112" width="13" height="40" rx="5" fill={active('quads')} opacity="0.85" />

      {/* GLUTES */}
      <ellipse cx="42" cy="108" rx="10" ry="8" fill={active('glutes')} opacity="0.6" />
      <ellipse cx="58" cy="108" rx="10" ry="8" fill={active('glutes')} opacity="0.6" />
    </svg>
  )
}
