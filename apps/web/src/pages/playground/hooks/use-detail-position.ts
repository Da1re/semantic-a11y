import { toDetailPosition, toShownViolations, type DetailPosition } from '../models/violation-order';
import { usePlaygroundStore } from '../store/use-playground-store';
import { useCurrentAudit } from './use-current-audit';

export function useDetailPosition(): DetailPosition | null {
  const { data } = useCurrentAudit();
  const petFilter = usePlaygroundStore((state) => state.petFilter);
  const selected = usePlaygroundStore((state) => state.selected);
  if (!data) return null;
  return toDetailPosition(toShownViolations(data.violations, petFilter), selected);
}
