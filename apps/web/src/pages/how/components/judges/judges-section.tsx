import { DocSubheading } from '../doc';
import { JudgeCards } from './judge-cards';
import { SeverityTable } from './severity-table';

export function JudgesSection() {
  return (
    <>
      <p>
        한 페이지를 세 가지 방법으로 봐요. 결과는 리포트 하나에 모이고, 위반마다 어느 판정에서 나왔는지(규칙 · AI · 키보드) 함께
        적혀요.
      </p>
      <JudgeCards />
      <DocSubheading>심각도</DocSubheading>
      <p>
        위반마다 심각도를 세 단계로 붙여요. AI는 판정할 때 기준서대로 심각도를 함께 내고, 규칙 판정은 axe가 알려 주는 영향도를
        옮겨요.
      </p>
      <SeverityTable />
    </>
  );
}
