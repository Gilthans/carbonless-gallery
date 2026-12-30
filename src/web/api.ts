import type { Fine, Loan } from "../db/schema";

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch("/api" + path, {
    ...init,
    headers: { "content-type": "application/json" },
  });
  if (!res.ok) throw new Error((await res.json()).error ?? "request failed");
  return res.json();
}

export const getLoans = (memberId: string) => call<Loan[]>("/members/" + memberId + "/loans");

export const returnLoan = (loanId: string) => call<Loan>("/loans/" + loanId + "/return", { method: "POST" });

export interface MemberFines {
  charged: Fine[];
  accruing: { loanId: string; amountCents: number; days: number; capped: boolean; lost: boolean }[];
  owedCents: number;
  blocked: boolean;
}

export const getFines = (memberId: string) => call<MemberFines>("/members/" + memberId + "/fines");

export const payFine = (fineId: string) => call<Fine>("/fines/" + fineId + "/pay", { method: "POST" });
