import { useMessages, type SiteLocale } from '@/app/i18n';
import { FactCard, type Fact } from '../doc';

interface ModeCard {
  title: string;
  isDefault?: boolean;
  facts: readonly Fact[];
}

// 키 보관 설명은 체험하기의 "키는 어디로 가나요?" 문구와 connection-vault.ts·vault-key.ts의 실제 동작을 따른다
const MESSAGES: Record<SiteLocale, { defaultTag: string; cards: readonly ModeCard[] }> = {
  ko: {
    defaultTag: '기본',
    cards: [
      {
        title: '샘플 결과(mock)',
        isDefault: true,
        facts: [
          { term: '어떻게', detail: '샘플마다 정답에 맞춰 미리 준비한 판정을 써요. 키 없이 바로 해 볼 수 있어요.' },
          {
            term: '무엇이 어디로',
            detail:
              '판정하려고 페이지를 밖으로 보내지 않아요. 직접 붙여 넣은 HTML에는 준비한 판정이 없어서, 지어내지 않고 ‘AI 미연결’로 두고 규칙 결과만 보여 줘요.',
          },
          { term: '키 보관', detail: '키가 필요 없어요.' },
        ],
      },
      {
        title: '내 AI로 판정',
        facts: [
          {
            term: '어떻게',
            detail:
              '점검하면 결과 패널에 요청 글과 이미지 한 장(후보 이미지에 번호를 붙여 모은 것)이 준비돼요. Claude 앱처럼 내가 쓰는 AI의 새 대화에 붙여 넣고, 돌려받은 JSON을 다시 붙여 넣으면 같은 검증기와 정답표로 채점해요.',
          },
          { term: '무엇이 어디로', detail: '페이지 내용은 내가 붙여 넣은 AI 서비스로만 가요. 사용량은 내 구독에서 써요.' },
          { term: '키 보관', detail: 'API 키와 결제가 필요 없어서 기억할 것도 없어요.' },
        ],
      },
      {
        title: 'Claude API 키',
        facts: [
          {
            term: '어떻게',
            detail:
              '키를 연결하면 점검할 때 실제 모델이 판정해요. ‘이미지도 보내기’를 끄면 대체 텍스트 판정은 신뢰도를 낮춰 사람 확인으로 보내요.',
          },
          {
            term: '무엇이 어디로',
            detail:
              '이 브라우저에서 Anthropic API로 바로 가고 semantic-a11y 서버를 거치지 않아요. 사용량은 내 계정에 청구돼요. Claude Pro·Max 구독은 API 키가 아니어서 API 크레딧이 따로 있어야 해요.',
          },
          {
            term: '키 보관',
            detail:
              '기본은 메모리에만 있어 새로고침하면 사라져요. ‘이 탭에 기억’을 켜면 AES-GCM으로 암호화해 이 탭에 두고, 탭을 닫으면 지워져요. 암호화 키는 꺼낼 수 없게 만들어 브라우저 저장소(IndexedDB)에 따로 둬서, 저장소 한쪽만 복사해서는 API 키를 되살릴 수 없어요. 이 사이트에서 실행되는 스크립트까지 막지는 못하니 공용 PC에서는 꺼 주세요.',
          },
        ],
      },
    ],
  },
  en: {
    defaultTag: 'Default',
    cards: [
      {
        title: 'Sample results (mock)',
        isDefault: true,
        facts: [
          { term: 'How', detail: 'Uses judgments prepared in advance to match each sample’s answers. You can try it right away, no key needed.' },
          {
            term: 'What goes where',
            detail:
              'No page is sent out for judgment. HTML you paste yourself has no prepared judgments, so instead of making them up, it is marked ‘AI not connected’ and only rule results are shown.',
          },
          { term: 'Key storage', detail: 'No key needed.' },
        ],
      },
      {
        title: 'Judge with my AI',
        facts: [
          {
            term: 'How',
            detail:
              'When you run a check, the results panel prepares a request text and one image (the candidate images, numbered and combined). Paste them into a new chat with the AI you use, like the Claude app, then paste back the JSON you get, and it’s scored with the same validator and answer key.',
          },
          { term: 'What goes where', detail: 'Page content goes only to the AI service you paste it into. Usage comes out of your own subscription.' },
          { term: 'Key storage', detail: 'No API key or billing needed, so there is nothing to remember.' },
        ],
      },
      {
        title: 'Claude API key',
        facts: [
          {
            term: 'How',
            detail:
              'Once you connect a key, a real model judges when you run a check. If you turn off ‘Send images too’, alt text judgments get lower confidence and go to human review.',
          },
          {
            term: 'What goes where',
            detail:
              'Requests go straight from this browser to the Anthropic API, without passing through any semantic-a11y server. Usage is billed to your account. A Claude Pro or Max subscription is not an API key, so you need API credits separately.',
          },
          {
            term: 'Key storage',
            detail:
              'By default the key stays only in memory and disappears when you reload. Turn on ‘Remember in this tab’ to encrypt it with AES-GCM and keep it in this tab; it’s cleared when you close the tab. The encryption key is made non-extractable and kept separately in browser storage (IndexedDB), so copying only one side of storage can’t recover the API key. This can’t stop scripts running on this site, so turn it off on shared computers.',
          },
        ],
      },
    ],
  },
};

export function ModeCards() {
  const messages = useMessages(MESSAGES);
  const defaultTag = <span className="rounded-lg bg-secondary px-2 py-0.5 text-sm font-semibold text-sub">{messages.defaultTag}</span>;

  return (
    <div className="space-y-4">
      {messages.cards.map((card) => (
        <FactCard key={card.title} title={card.title} tagSlot={card.isDefault && defaultTag} facts={card.facts} />
      ))}
    </div>
  );
}
