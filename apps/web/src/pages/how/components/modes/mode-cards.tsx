import { FactCard } from '../doc';

// 키 보관 설명은 체험하기의 "키는 어디로 가나요?" 문구와 connection-vault.ts·vault-key.ts의 실제 동작을 따른다
export function ModeCards() {
  return (
    <div className="space-y-4">
      <FactCard
        title="샘플 결과(mock)"
        tagSlot={<span className="rounded-lg bg-secondary px-2 py-0.5 text-sm font-semibold text-sub">기본</span>}
        facts={[
          { term: '어떻게', detail: '샘플마다 정답에 맞춰 미리 준비한 판정을 써요. 키 없이 바로 해 볼 수 있어요.' },
          {
            term: '무엇이 어디로',
            detail:
              '판정하려고 페이지를 밖으로 보내지 않아요. 직접 붙여 넣은 HTML에는 준비한 판정이 없어서, 지어내지 않고 ‘AI 미연결’로 두고 규칙 결과만 보여 줘요.',
          },
          { term: '키 보관', detail: '키가 필요 없어요.' },
        ]}
      />
      <FactCard
        title="내 AI로 판정"
        facts={[
          {
            term: '어떻게',
            detail:
              '점검하면 결과 패널에 요청 글과 이미지 한 장(후보 이미지에 번호를 붙여 모은 것)이 준비돼요. Claude 앱처럼 내가 쓰는 AI의 새 대화에 붙여 넣고, 돌려받은 JSON을 다시 붙여 넣으면 같은 검증기와 정답표로 채점해요.',
          },
          { term: '무엇이 어디로', detail: '페이지 내용은 내가 붙여 넣은 AI 서비스로만 가요. 사용량은 내 구독에서 써요.' },
          { term: '키 보관', detail: 'API 키와 결제가 필요 없어서 기억할 것도 없어요.' },
        ]}
      />
      <FactCard
        title="Claude API 키"
        facts={[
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
        ]}
      />
    </div>
  );
}
