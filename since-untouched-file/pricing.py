def subtotal(items):
    return sum(i.price for i in items)


def discount(total):
    return total * 0.1 if total > 200 else total * 0.05 if total > 100 else 0


def total(items):
    sub = subtotal(items)
    return round(sub - discount(sub), 2)
