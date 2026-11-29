import dataclasses
from typing import (
    Iterable,
    Optional,
    Sized,
    Sequence,
)

from shop import Item


@dataclasses.dataclass(frozen=True)
class Invoice:
    order_id: str
    items: Sequence[Item]
    lines: Sequence[Item]
    currency: Optional[str]

    @classmethod
    def from_row(
        cls,
        row: object,
        lines: Iterable[Item],
        currency: Optional[str],
    ) -> "Invoice":
        return cls(
            order_id=row.id,
            items=row.items,
            lines=list(lines),
            currency=currency,
        )

    def totals(self, thresholds: Sequence[float]) -> "Totals":
        return Totals(hits=[self.count(t) for t in thresholds])

    def count(self, threshold: float) -> int:
        matched = [i for i in self.lines if i.price >= threshold]
        return len(matched)

    def share(self, threshold: float) -> Optional[float]:
        if not self.items:
            return None
        return self.count(threshold) / len(self.items)
