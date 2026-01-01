export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string | null;
  replacementCents: number;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  joinedAt: Date;
}

export interface Loan {
  id: string;
  bookId: string;
  memberId: string;
  borrowedAt: Date;
  dueAt: Date;
  returnedAt: Date | null;
}
