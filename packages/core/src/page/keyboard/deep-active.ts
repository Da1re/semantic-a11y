export interface ActiveTarget {
  /** 실제로 초점을 가진 요소(Shadow DOM·같은 출처 iframe 안까지 따라 들어간 것) */
  el: Element;
  inFrame: boolean;
  /** 초점이 들여다볼 수 없는(다른 출처) iframe 안에 있다. el은 그 iframe 요소다 */
  opaque: boolean;
  /** 바깥 문서에서 본 초점 요소(iframe이면 iframe 요소). 제외 영역 판정에 쓴다 */
  top: Element;
}

// 다른 출처 iframe의 contentDocument는 null이다(같은 출처면 문서가 보인다)
function frameDocument(el: Element): Document | null {
  if (el.tagName !== 'IFRAME') return null;
  try {
    return (el as HTMLIFrameElement).contentDocument;
  } catch {
    return null;
  }
}

function frameActiveElement(el: Element): Element | null {
  const doc = frameDocument(el);
  const active = doc?.activeElement ?? null;
  return active && active !== doc?.body ? active : null;
}

function descend(el: Element, inFrame: boolean): Pick<ActiveTarget, 'el' | 'inFrame'> {
  const shadowActive = el.shadowRoot?.activeElement;
  if (shadowActive) return descend(shadowActive, inFrame);
  const frameActive = frameActiveElement(el);
  if (frameActive) return descend(frameActive, true);
  return { el, inFrame };
}

/** 초점이 문서 밖(body)이면 null */
export function findActive(doc: Document): ActiveTarget | null {
  const top = doc.activeElement;
  if (!top || top === doc.body || top === doc.documentElement) return null;
  const found = descend(top, false);
  return { ...found, opaque: found.el.tagName === 'IFRAME' && frameDocument(found.el) === null, top };
}
