/** 영어 화면의 위반 건수 뒤 명사. 한 건이면 단수로 써야 자연스럽다 */
export function toViolationNoun(count: number): string {
  return count === 1 ? 'violation' : 'violations';
}
