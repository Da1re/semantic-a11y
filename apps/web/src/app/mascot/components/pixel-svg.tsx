import type { CSSProperties } from 'react';
import type { PixelImage } from '../models/pixel-art';

interface PixelSvgProps {
  image: PixelImage;
  className?: string;
  style?: CSSProperties;
}

// 꾸밈 그림이라 화면낭독기에서 숨긴다. 뜻은 늘 옆의 글자로 전한다
export function PixelSvg({ image, className, style }: PixelSvgProps) {
  return (
    <svg
      viewBox={`0 0 ${image.width} ${image.height}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      {image.runs.map((run) => (
        <rect key={`${run.x}-${run.y}`} x={run.x} y={run.y} width={run.width} height={1} fill={run.color} />
      ))}
    </svg>
  );
}
