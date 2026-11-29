import dataclasses
from typing import (
    Iterable,
    Optional,
    Sequence,
)

from shop import Item


@dataclasses.dataclass(frozen=True)
class Order:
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
    ) -> "Order":
        return cls(
            order_id=row.id,
            items=row.items,
            lines=list(lines),
            currency=currency,
        )

    def hits(self, threshold: float) -> int:
        return sum(1 for i in self.lines if i.price >= threshold)

    def misses(self, threshold: float) -> int:
        return len(self.items) - self.hits(threshold)

    def share(self, threshold: float) -> Optional[float]:
        if not self.items:
            return None
        return self.hits(threshold) / len(self.items)
