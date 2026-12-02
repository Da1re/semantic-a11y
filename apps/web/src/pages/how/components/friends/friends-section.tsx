import { useLocaleStore, useMessages, type SiteLocale } from '@/app/i18n';
import { PET_KIND, PET_KINDS, PET_NAME, type PetKind } from '@/app/mascot';
import { FriendCard } from './friend-card';

interface FriendsMessages {
  intro: string;
  looksAt: Record<PetKind, string>;
  bestPractice: (name: string) => string;
}

const MESSAGES: Record<SiteLocale, FriendsMessages> = {
  ko: {
    intro:
      '위반마다 KWCAG 번호로 담당 친구가 정해져요. 판정 출처(규칙 · AI · 키보드)와 상관없이 같은 번호면 같은 친구가 맡아요. 체험하기 결과의 ‘분야별로 보기’도 이 나눔을 따라요.',
    looksAt: {
      rabbit: '대체 텍스트가 그림 내용과 맞는지 봐요. 영상 자막과 소리 자동 재생도 맡아요.',
      bear: '링크 글자로 목적지를 알 수 있는지 봐요. 페이지 제목·건너뛰기 링크·언어 표시처럼 페이지의 길잡이와 구조도 맡아요.',
      cat: '색으로만 알리는 정보와 글자 대비를 봐요. 표 구성과 지시사항, 입력칸 레이블과 오류 안내도 맡아요.',
      dog: 'Tab 순서와 초점 표시처럼 키보드로 닿는지 봐요. 시간 제한·깜빡임·포인터 입력도 맡아요.',
    },
    bestPractice: (name) => `KWCAG 항목에 대응하지 않는 axe 권장 사항은 ${name}가 맡아요.`,
  },
  en: {
    intro:
      'Each violation is assigned to a friend by its KWCAG number. Whatever the source (rule · AI · keyboard), the same number always goes to the same friend. ‘Filter by area’ in the Try it results follows this split too.',
    looksAt: {
      rabbit: 'Checks whether alt text matches what the image shows. Also handles video captions and sound that plays automatically.',
      bear: 'Checks whether the link text tells you where it goes. Also handles page wayfinding and structure, such as page titles, skip links and language markup.',
      cat: 'Checks information conveyed only by color, and text contrast. Also handles table structure and instructions, input labels and error messages.',
      dog: 'Checks whether things are reachable by keyboard, such as Tab order and focus indicators. Also handles time limits, flashing and pointer input.',
    },
    bestPractice: (name) => `axe best practices with no matching KWCAG item go to ${name}.`,
  },
};

export function FriendsSection() {
  const messages = useMessages(MESSAGES);
  const locale = useLocaleStore((state) => state.locale);

  return (
    <>
      <p>{messages.intro}</p>
      <div className="space-y-4">
        {PET_KINDS.map((kind) => (
          <FriendCard key={kind} kind={kind} looksAt={messages.looksAt[kind]} />
        ))}
      </div>
      <p className="text-[15px] text-sub">{messages.bestPractice(PET_NAME[PET_KIND.BEAR][locale])}</p>
    </>
  );
}
