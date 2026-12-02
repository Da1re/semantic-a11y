// 선택자 문자열은 Shadow DOM·iframe 안에서 겹칠 수 있어서, 같은 요소인지는 요소마다 붙인 번호로 본다.
// 페이지에 주입한 코드가 살아 있는 동안(페이지 하나) 같은 요소는 같은 번호다
const keys = new WeakMap<Element, number>();
const counter = { next: 1 };

export function keyOf(el: Element): number {
  const known = keys.get(el);
  if (known !== undefined) return known;
  const key = counter.next;
  counter.next += 1;
  keys.set(el, key);
  return key;
}
