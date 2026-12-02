// 사용자가 준 선택자나 페이지에서 만든 선택자가 잘못돼도 검사 전체가 멈추지 않게, 찾지 못한 것으로 본다
export function querySafe(root: ParentNode, selector: string): Element | null {
  try {
    return root.querySelector(selector);
  } catch {
    return null;
  }
}

export function countSafe(root: ParentNode, selector: string): number {
  try {
    return root.querySelectorAll(selector).length;
  } catch {
    return 0;
  }
}
