LABELS = {
    "new": "New",
    "paid": "Paid",
    "refunded": "Refunded",
    "void": "Void",
}


def label(status):
    return LABELS.get(status, status.title())
