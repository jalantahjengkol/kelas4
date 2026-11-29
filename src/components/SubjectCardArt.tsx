import { SubjectMeta } from '../types/game';
import { ResilientImage } from './ResilientImage';

export function SubjectCardArt({ subject }: { subject: SubjectMeta }) {
  if (subject.imagePath) {
    return (
      <ResilientImage
        src={subject.imagePath}
        alt={`Ilustrasi mata pelajaran ${subject.title}`}
        fallbackTitle={subject.shortTitle}
        className="w-full h-44 sm:h-full object-cover"
      />
    );
  }

  // Custom inline SVG vector artwork for the 4 additional subjects (slots 5-8)
  if (subject.id === 'inggris') {
    return (
      <div className="w-full h-44 sm:h-full bg-sky-50 flex items-center justify-center p-4">
        <svg viewBox="0 0 180 140" className="w-full h-full max-w-[170px]" aria-hidden="true">
          <rect x="20" y="22" width="140" height="96" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="58" cy="64" r="24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <path d="M58 40 V88 M34 64 H82" stroke="#0284C7" strokeWidth="1.75" />
          <ellipse cx="58" cy="64" rx="11" ry="24" fill="none" stroke="#0284C7" strokeWidth="1.75" />
          <rect x="96" y="44" width="48" height="14" rx="4" fill="#0284C7" />
          <text x="120" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">ABC</text>
          <rect x="96" y="66" width="48" height="8" rx="3" fill="#BAE6FD" />
          <rect x="96" y="80" width="36" height="8" rx="3" fill="#BAE6FD" />
        </svg>
      </div>
    );
  }

  if (subject.id === 'sunda') {
    return (
      <div className="w-full h-44 sm:h-full bg-teal-50 flex items-center justify-center p-4">
        <svg viewBox="0 0 180 140" className="w-full h-full max-w-[170px]" aria-hidden="true">
          {/* Stylized Sundanese Kujang & Bamboo Angklung motif */}
          <rect x="22" y="22" width="136" height="96" rx="14" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
          <rect x="44" y="42" width="10" height="58" rx="3" fill="#99F6E4" stroke="#0F766E" strokeWidth="2" />
          <rect x="64" y="50" width="10" height="50" rx="3" fill="#5EEAD4" stroke="#0F766E" strokeWidth="2" />
          <rect x="84" y="58" width="10" height="42" rx="3" fill="#2DD4BF" stroke="#0F766E" strokeWidth="2" />
          <line x1="36" y1="98" x2="104" y2="98" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
          {/* Mountain Priangan silhouette */}
          <path d="M108 98 L128 58 L148 98 Z" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="136" cy="46" r="7" fill="#FBBF24" />
        </svg>
      </div>
    );
  }

  if (subject.id === 'pjok') {
    return (
      <div className="w-full h-44 sm:h-full bg-green-50 flex items-center justify-center p-4">
        <svg viewBox="0 0 180 140" className="w-full h-full max-w-[170px]" aria-hidden="true">
          <rect x="22" y="22" width="136" height="96" rx="14" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.5" />
          {/* Soccer ball */}
          <circle cx="66" cy="70" r="24" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
          <polygon points="66,58 75,65 71,76 61,76 57,65" fill="#1E293B" />
          {/* Badminton shuttlecock / trophy whistle motif */}
          <circle cx="122" cy="78" r="13" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.2" />
          <path d="M114 50 L130 50 L126 66 L118 66 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
        </svg>
      </div>
    );
  }

  // Seni Budaya (SBdP)
  return (
    <div className="w-full h-44 sm:h-full bg-violet-50 flex items-center justify-center p-4">
      <svg viewBox="0 0 180 140" className="w-full h-full max-w-[170px]" aria-hidden="true">
        <rect x="22" y="22" width="136" height="96" rx="14" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.5" />
        {/* Painter Palette */}
        <path
          d="M90 38 C56 38 42 58 46 78 C50 96 70 102 84 96 C92 92 94 82 102 82 C110 82 114 94 124 92 C136 90 142 74 134 58 C126 44 108 38 90 38 Z"
          fill="#EDE9FE"
          stroke="#6D28D9"
          strokeWidth="2.2"
        />
        <circle cx="66" cy="64" r="6" fill="#EF4444" />
        <circle cx="84" cy="54" r="6" fill="#F59E0B" />
        <circle cx="106" cy="56" r="6" fill="#2563EB" />
        <circle cx="120" cy="70" r="6" fill="#10B981" />
        <circle cx="68" cy="82" r="5" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.8" />
      </svg>
    </div>
  );
}
