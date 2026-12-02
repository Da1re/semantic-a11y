import { Link } from 'react-router';
import { PET_MODE, PetTeam } from '@/app/mascot';
import { LandingBand, SectionHeading } from '../../shared';

export function CtaSection() {
  return (
    <LandingBand titleId="cta-title" className="pt-0">
      <div className="grid justify-items-center gap-3.5 rounded-[36px] bg-secondary px-6 py-[clamp(32px,5vw,56px)] text-center">
        <PetTeam mode={PET_MODE.HAPPY} className="flex gap-[clamp(8px,2vw,20px)]" petClassName="w-[clamp(48px,7vw,72px)]" />
        <SectionHeading id="cta-title">샘플 세 개로 바로 해 볼 수 있어요</SectionHeading>
        <p className="text-sub">쇼핑몰 상품 상세, 회원가입 폼, 기관 공지·통계. 모두 직접 만든 가상 페이지예요.</p>
        <Link to="/playground" className="btn-primary min-h-14 px-8 py-3 text-lg">
          플레이그라운드 열기
        </Link>
      </div>
    </LandingBand>
  );
}
