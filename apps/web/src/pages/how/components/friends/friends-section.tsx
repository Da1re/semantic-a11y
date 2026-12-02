import { PET_KIND, PET_KINDS, PET_NAME, type PetKind } from '@/app/mascot';
import { FriendCard } from './friend-card';

const LOOKS_AT: Record<PetKind, string> = {
  rabbit: '대체 텍스트가 그림 내용과 맞는지 봐요. 영상 자막과 소리 자동 재생도 맡아요.',
  bear: '링크 글자로 목적지를 알 수 있는지 봐요. 페이지 제목·건너뛰기 링크·언어 표시처럼 페이지의 길잡이와 구조도 맡아요.',
  cat: '색으로만 알리는 정보와 글자 대비를 봐요. 표 구성과 지시사항, 입력칸 레이블과 오류 안내도 맡아요.',
  dog: 'Tab 순서와 초점 표시처럼 키보드로 닿는지 봐요. 시간 제한·깜빡임·포인터 입력도 맡아요.',
};

export function FriendsSection() {
  return (
    <>
      <p>
        위반마다 KWCAG 번호로 담당 친구가 정해져요. 판정 출처(규칙 · AI · 키보드)와 상관없이 같은 번호면 같은 친구가 맡아요.
        체험하기 결과의 ‘분야별로 보기’도 이 나눔을 따라요.
      </p>
      <div className="space-y-4">
        {PET_KINDS.map((kind) => (
          <FriendCard key={kind} kind={kind} looksAt={LOOKS_AT[kind]} />
        ))}
      </div>
      <p className="text-[15px] text-sub">KWCAG 항목에 대응하지 않는 axe 권장 사항은 {PET_NAME[PET_KIND.BEAR].ko}가 맡아요.</p>
    </>
  );
}
