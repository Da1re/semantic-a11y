import { useRef, useState } from 'react';
import { REVIEW_STATUS } from '../../constants/review-status';
import { useReviewStore } from '../../store/use-review-store';
import { SMALL_BUTTON } from './constants/small-button';
import { toDecisionText } from './models/to-decision-text';
import { RejectForm } from './reject-form';

interface ReviewActionsProps {
  fingerprint: string;
}

export function ReviewActions({ fingerprint }: ReviewActionsProps) {
  const decision = useReviewStore((state) => state.decisions[fingerprint]);
  const approve = useReviewStore((state) => state.approve);
  const reject = useReviewStore((state) => state.reject);
  const undo = useReviewStore((state) => state.undo);
  const [isRejecting, setIsRejecting] = useState(false);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const rejectButtonRef = useRef<HTMLButtonElement>(null);

  // 누른 버튼이 결정 후 사라지므로, 초점이 문서 처음으로 튀지 않게 결과 문장으로 옮긴다
  const focusAfterRender = (target: { current: HTMLElement | null }) =>
    requestAnimationFrame(() => target.current?.focus());
  const decide = (run: () => void) => {
    run();
    setIsRejecting(false);
    focusAfterRender(statusRef);
  };
  const cancelReject = () => {
    setIsRejecting(false);
    focusAfterRender(rejectButtonRef);
  };
  const rejectReason = decision?.status === REVIEW_STATUS.REJECTED ? ` 사유: ${decision.reason}` : '';

  return (
    <div className="flex flex-wrap items-center gap-2.5 border-t-2 border-dashed border-line pt-3">
      <p ref={statusRef} tabIndex={-1} className="basis-full text-sm font-bold">
        {toDecisionText(decision, isRejecting)}
        <span className="font-normal">{rejectReason}</span>
      </p>
      {decision && (
        <button type="button" onClick={() => decide(() => undo(fingerprint))} className={`btn-secondary ${SMALL_BUTTON}`}>
          되돌리기
        </button>
      )}
      {!decision && isRejecting && (
        <RejectForm onSubmit={(reason) => decide(() => reject(fingerprint, reason))} onCancel={cancelReject} />
      )}
      {!decision && !isRejecting && (
        <>
          <button type="button" onClick={() => decide(() => approve(fingerprint))} className={`btn-primary ${SMALL_BUTTON}`}>
            승인
          </button>
          <button
            ref={rejectButtonRef}
            type="button"
            onClick={() => setIsRejecting(true)}
            className={`btn-secondary ${SMALL_BUTTON}`}
          >
            반려
          </button>
        </>
      )}
    </div>
  );
}
