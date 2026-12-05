LABELS = {
    "new": "New",
    "paid": "Paid",
}


def label(status):
    return LABELS.get(status, status)
