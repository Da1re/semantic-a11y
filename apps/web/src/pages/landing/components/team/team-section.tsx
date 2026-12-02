import { PET_KIND } from '@/app/mascot';
import { LandingBand, SectionIntro } from '../../shared';
import { AltDemo, FormDemo, KeyDemo, LinkDemo } from './demos';
import { TeamTile } from './team-tile';

const TILES = [
  {
    kind: PET_KIND.RABBIT,
    kwcag: ['5.1.1', '5.2.1'],
    span: 'lg:col-span-4',
    demo: <AltDemo />,
    line: '…음. 사진은 아이보리 린넨 셔츠인데, 설명은 "빨간 원피스"래.',
  },
  {
    kind: PET_KIND.BEAR,
    kwcag: ['6.4.3'],
    span: 'lg:col-span-2',
    demo: <LinkDemo />,
    line: '…그냥 넘어가려 했는데. "자세히"가 셋이야. 어디로 가?',
  },
  {
    kind: PET_KIND.CAT,
    kwcag: ['5.4.1', '7.3.2'],
    span: 'lg:col-span-2',
    demo: <FormDemo />,
    line: '…빨간 글자만 보고 필수인 줄 알라고?',
  },
  {
    kind: PET_KIND.DOG,
    kwcag: ['6.1.1', '6.1.2'],
    span: 'lg:col-span-4',
    demo: <KeyDemo />,
    line: '…Tab을 세 번 눌렀는데 "리뷰 더보기"엔 한 번도 안 서더라.',
  },
] as const;

export function TeamSection() {
  return (
    <LandingBand titleId="team-title">
      <SectionIntro
        titleId="team-title"
        kicker="한 팀, 네 가지 눈"
        title="넷이 나눠 맡아요"
        lead="평소엔 시큰둥한 일자 눈이에요. 맡은 문제를 찾으면 눈이 번쩍 뜨이고, 다 고치면 하트를 띄워요."
      />
      <div className="mt-9 grid gap-5 lg:grid-cols-6">
        {TILES.map((tile) => (
          <TeamTile
            key={tile.kind}
            kind={tile.kind}
            kwcag={tile.kwcag}
            className={tile.span}
            demo={tile.demo}
            line={tile.line}
          />
        ))}
      </div>
    </LandingBand>
  );
}
