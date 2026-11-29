RATE = 0.17
ROUND_TO = 2


def tax(amount):
    return round(amount * RATE, ROUND_TO)
