import styles from './pixel-progress.module.css';

// 꾸밈이라 화면낭독기에서 숨기고, 진행 상황은 옆 문장으로 전한다
export function PixelProgress() {
  return (
    <div aria-hidden="true" className="mt-3 grid grid-cols-12 gap-1">
      {Array.from({ length: 12 }, (_, index) => (
        <span
          key={index}
          className={`h-3 rounded-[2px] bg-primary ${index < 5 ? 'opacity-100' : 'opacity-25'} ${styles.cell}`}
          style={{ animationDelay: `${index * 0.15}s` }}
        />
      ))}
    </div>
  );
}
