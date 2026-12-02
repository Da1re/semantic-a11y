import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface DocLinkProps {
  to: string;
  children: ReactNode;
}

// 문장 속 링크는 색만으로 구분되지 않게 밑줄을 늘 둔다
export function DocLink({ to, children }: DocLinkProps) {
  return (
    <Link to={to} className="text-primary underline underline-offset-[3px] hover:decoration-2">
      {children}
    </Link>
  );
}
