import { Lottie } from 'lottie-react';

/**
 * Lottie React komponenti uchun engil o'ram (wrapper)
 */
export default function LottieBadge({ animationData, size = 36, className = '' }) {
  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Lottie src={animationData} loop autoplay style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
