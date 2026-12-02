import { Link } from 'react-router';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_MODE, PetTeam } from '@/app/mascot';
import { LandingBand, SectionHeading } from '../../shared';

const MESSAGES: Record<SiteLocale, { title: string; lead: string; cta: string }> = {
  ko: {
    title: '샘플 세 개로 바로 해 볼 수 있어요',
    lead: '쇼핑몰 상품 상세, 회원가입 폼, 기관 공지·통계. 모두 직접 만든 가상 페이지예요.',
    cta: '체험해 보기',
  },
  en: {
    title: 'Try it right away with three samples',
    lead: 'A shop product page, a sign-up form, and public notices and statistics. All of them are fictional pages we made ourselves.',
    cta: 'Try it',
  },
};

export function CtaSection() {
  const messages = useMessages(MESSAGES);

  return (
    <LandingBand titleId="cta-title" className="pt-0">
      <div className="grid justify-items-center gap-3.5 rounded-[36px] bg-secondary px-6 py-[clamp(32px,5vw,56px)] text-center">
        <PetTeam mode={PET_MODE.HAPPY} className="flex gap-[clamp(8px,2vw,20px)]" petClassName="w-[clamp(48px,7vw,72px)]" />
        <SectionHeading id="cta-title">{messages.title}</SectionHeading>
        <p className="text-sub">{messages.lead}</p>
        <Link to="/try" className="btn-primary min-h-14 px-8 py-3 text-lg">
          {messages.cta}
        </Link>
      </div>
    </LandingBand>
  );
}
