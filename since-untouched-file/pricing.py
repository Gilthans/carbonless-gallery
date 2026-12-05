def subtotal(items):
    return sum(i.price for i in items)


def discount(total):
    return 0


def total(items):
    sub = subtotal(items)
    return sub - discount(sub)
