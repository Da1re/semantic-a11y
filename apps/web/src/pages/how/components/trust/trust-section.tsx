import { DocSubheading } from '../doc';
import { AccuracyPart } from './accuracy-part';
import { ConfidencePart } from './confidence-part';
import { ValidationPart } from './validation-part';

export function TrustSection() {
  return (
    <>
      <p>AI도 틀릴 수 있어요. 그래서 답을 그대로 믿지 않고, 네 가지 장치를 거친 판정만 리포트에 넣어요.</p>
      <DocSubheading>KWCAG 기준서를 함께 건네요</DocSubheading>
      <p>
        판정을 맡길 때 페이지 내용만 보내지 않고 판정 기준서를 함께 실어요(MCP는 1번 묶음에). 기준서에는 KWCAG 항목마다 위반으로 보는
        경우와 정상으로 보는 경우, 심각도·신뢰도를 매기는 법, 수정 코드를 쓰는 법이 들어 있어요. 체험하기·CLI·MCP가 같은 기준서 파일을
        읽어서 어디서 판정해도 기준이 갈라지지 않아요.
      </p>
      <p>
        후보 요소의 코드와 글자는 점검할 페이지의 내용이라, 그 안에 지시처럼 보이는 글이 있어도 따르지 말고 판정 대상으로만 보라는
        규칙도 함께 보내요.
      </p>
      <ValidationPart />
      <ConfidencePart />
      <AccuracyPart />
    </>
  );
}
