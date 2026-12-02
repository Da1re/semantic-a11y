import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PetTeam, TalkBox } from '@/app/mascot';
import { TryNav } from '../../try-nav/try-nav';

const MESSAGES: Record<SiteLocale, { title: string; heading: string; lead: string; talk: string }> = {
  ko: {
    title: '체험하기',
    heading: '사람 확인',
    lead: 'AI 신뢰도가 70% 미만인 판정을 모았어요. 승인하면 리포트에 그대로 싣고, 반려하면 리포트 내보내기에서 빼요. 결정은 이 브라우저에만 저장돼요.',
    talk: '…확신이 70%가 안 되는 것만 골라 왔어. 이건 네가 봐 줘.',
  },
  en: {
    title: 'Try it',
    heading: 'Human review',
    lead: 'Here are the AI judgments with confidence below 70%. Approve one to keep it in the report as is, or reject it to leave it out of the report export. Your decisions are saved only in this browser.',
    talk: '…I only brought the ones I’m less than 70% sure about. Could you check these?',
  },
};

export function ReviewIntro() {
  const messages = useMessages(MESSAGES);

  return (
    <div>
      <h1 className="text-[clamp(28px,3.4vw,40px)] leading-[1.3] font-bold tracking-[-0.02em]">{messages.title}</h1>
      <TryNav />
      <h2 className="mt-6 text-xl font-bold">{messages.heading}</h2>
      <p className="mt-2 max-w-[42em] leading-relaxed text-sub">{messages.lead}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="lcd-screen rounded-2xl px-4 pt-3 pb-2">
          <PetTeam className="flex gap-2" petClassName="w-10" />
        </div>
        <TalkBox speaker={PET_KIND.BEAR} className="min-w-60 flex-1">
          {messages.talk}
        </TalkBox>
      </div>
    </div>
  );
}
