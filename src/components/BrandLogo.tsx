import { publicUrl } from '@/config/siteConfig';

export function BrandLogo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return <img src={publicUrl('/logo.svg')} alt="Montenegro Landing Pad" className={className} style={{ height: size, width: 'auto', display: 'block' }} />;
}
