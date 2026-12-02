import type { ReactNode } from 'react';
import { useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PET_MODE, TalkBox } from '@/app/mascot';
import { useCurrentAudit } from '../../../hooks/use-current-audit';
import { isCleanReport } from '../../../models/clean-report';
import { usePlaygroundStore } from '../../../store/use-playground-store';
import { StateScreen } from './state-screen';

const MESSAGES: Record<SiteLocale, { count: ReactNode; fixed: string; original: string; talk: string }> = {
  ko: {
    count: (
      <>
        위반 <b className="text-primary">0건</b>
      </>
    ),
    fixed: '수정 코드를 적용한 페이지를 다시 점검했어요. 넷 다 더 찾은 게 없대요.',
    original: '규칙 엔진도, 친구 넷도 더 찾은 게 없대요.',
    talk: '…뭐, 이 정도면 괜찮네.',
  },
  en: {
    count: (
      <>
        <b className="text-primary">0</b> violations
      </>
    ),
    fixed: 'We checked the page again with the fixes applied. None of the four found anything more.',
    original: 'Neither the rule engine nor the four friends found anything more.',
    talk: '…Well, I guess this is fine.',
  },
};

export function AuditClean() {
  const { data } = useCurrentAudit();
  const isFixedView = usePlaygroundStore((state) => state.view === 'fixed');
  const messages = useMessages(MESSAGES);
  if (!data || !isCleanReport(data)) return null;

  const message = isFixedView ? messages.fixed : messages.original;

  return (
    <div>
      <StateScreen mode={PET_MODE.HAPPY} />
      <p className="mt-3 text-[26px] font-bold">{messages.count}</p>
      <p className="text-sub">{message}</p>
      <TalkBox speaker={PET_KIND.CAT} className="mt-3">
        {messages.talk}
      </TalkBox>
    </div>
  );
}
