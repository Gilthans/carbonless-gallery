RATE = 0.18
ROUND_TO = 2


def tax(amount):
    return round(amount * RATE, ROUND_TO)
