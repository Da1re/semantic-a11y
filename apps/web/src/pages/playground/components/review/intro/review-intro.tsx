import { Link } from 'react-router';
import { PET_KIND, PetTeam, TalkBox } from '@/app/mascot';

export function ReviewIntro() {
  return (
    <div>
      <h1 className="text-[clamp(28px,3.4vw,40px)] leading-[1.3] font-bold tracking-[-0.02em]">검수 대기열</h1>
      <p className="mt-3 max-w-[42em] leading-relaxed text-sub">
        AI 신뢰도가 70% 미만인 판정을 모았어요. 승인하면 리포트에 그대로 싣고, 반려하면 리포트 내보내기에서 빼요.
        결정은 이 브라우저에만 저장돼요.
      </p>
      <p className="mt-2.5">
        <Link to="/playground" className="font-semibold text-primary underline underline-offset-3">
          플레이그라운드로 돌아가기
        </Link>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="lcd-screen rounded-2xl px-4 pt-3 pb-2">
          <PetTeam className="flex gap-2" petClassName="w-10" />
        </div>
        <TalkBox speaker={PET_KIND.BEAR} className="min-w-60 flex-1">
          …확신이 70%가 안 되는 것만 골라 왔어. 이건 네가 봐 줘.
        </TalkBox>
      </div>
    </div>
  );
}
