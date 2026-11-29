def checkout(order, tax):
    total = order.price
    audit(order)
    total += tax
    return total
