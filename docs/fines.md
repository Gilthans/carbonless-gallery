# Fines and reminders

Lendly charges a fine for a book that comes back late, and emails members
before and after a book is due.

## Fines

- **Grace days:** nothing is charged until a loan is more than
  `FINE_GRACE_DAYS` (2) days late. After that, every late day counts,
  the grace days too.
- **Rate:** `FINE_CENTS_PER_DAY` (25 cents) a day; Sundays don't count.
- **Cap:** a fine stops at `FINE_CAP_CENTS` ($10). A member who owes that
  much can't borrow until they pay.
- **Lost:** a book 60 days late is charged at its replacement cost
  instead of the late fine.

A fine is charged when the book comes back. Until then the member's page
shows what it would be today. The desk can waive a fine; a member can pay
one from their page.

## Reminders

`REMINDER_DAYS` (`-2,1,7`) lists when letters go out, in days from the due
day: 2 days before ("due soon"), the day after ("overdue") and a week
after ("final notice"). Each goes out once, at 9:00 UTC, however many
servers run.
