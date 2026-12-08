import { useState } from 'react';
import { BookOpen, Award, Compass, CheckCircle2, Trophy } from 'lucide-react';

interface BookIllustrationProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackBg?: string;
}

export function BookIllustration({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'CODEPATH Illustration',
  fallbackBg = '#EEF3FF'
}: BookIllustrationProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
        style={{ backgroundColor: fallbackBg }}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-10 h-10 text-[#4169E1] mb-3" />
        <span className="font-display font-bold text-sm text-[#243047]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}

export function AchievementMedal({
  id,
  unlocked,
  accentHex
}: {
  id: string;
  unlocked: boolean;
  accentHex: string;
}) {
  const iconColor = unlocked ? '#FFFFFF' : '#7A869F';
  const fillBg = unlocked ? accentHex : '#EFE8D8';

  const renderIcon = () => {
    switch (id) {
      case 'first-lesson':
        return <BookOpen className="w-6 h-6" style={{ color: iconColor }} />;
      case 'quiz-explorer':
        return <Compass className="w-6 h-6" style={{ color: iconColor }} />;
      case 'programming-learner':
        return <CheckCircle2 className="w-6 h-6" style={{ color: iconColor }} />;
      case 'interview-ready':
        return <Award className="w-6 h-6" style={{ color: iconColor }} />;
      default:
        return <Trophy className="w-6 h-6" style={{ color: iconColor }} />;
    }
  };

  return (
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 transition-transform"
      style={{
        backgroundColor: fillBg,
        borderColor: unlocked ? '#243047' : 'rgba(36, 48, 71, 0.18)',
        boxShadow: unlocked ? '0 3px 0 #243047' : 'none'
      }}
    >
      {renderIcon()}
    </div>
  );
}
