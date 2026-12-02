import { PIXEL_ICON, PixelIcon } from '@/app/mascot';
import './cloud-drift.css';

// 움직임을 멈춘 화면에서도 구름이 한쪽에 몰리지 않게 멈춘 자리를 따로 준다
const CLOUDS = [
  { key: 'c1', className: 'hero-cloud top-[8%] left-[5%] w-[min(110px,9%)]' },
  { key: 'c2', className: 'hero-cloud hero-cloud-2 top-[36%] left-[86%] w-[min(80px,6.5%)]' },
  { key: 'c3', className: 'hero-cloud hero-cloud-3 top-[60%] left-[9%] w-[min(96px,8%)]' },
] as const;

export function HeroClouds() {
  return CLOUDS.map((cloud) => (
    <span key={cloud.key} aria-hidden="true" className={`absolute opacity-60 ${cloud.className}`}>
      <PixelIcon name={PIXEL_ICON.CLOUD} className="w-full" />
    </span>
  ));
}
