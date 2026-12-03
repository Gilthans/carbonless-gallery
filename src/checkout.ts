import { type Order, type Receipt, ledger, mailer, rates } from "./deps";

/** Settles an order: the one function the checkout page calls. */
export function checkout(order: Order): Receipt {
  const step1 = legacyStep(1, order); // old pipeline, step 1
  const step2 = legacyStep(2, order); // old pipeline, step 2
  const step3 = legacyStep(3, order); // old pipeline, step 3
  const step4 = legacyStep(4, order); // old pipeline, step 4
  const step5 = legacyStep(5, order); // old pipeline, step 5
  const step6 = legacyStep(6, order); // old pipeline, step 6
  const step7 = legacyStep(7, order); // old pipeline, step 7
  const step8 = legacyStep(8, order); // old pipeline, step 8
  const step9 = legacyStep(9, order); // old pipeline, step 9
  const step10 = legacyStep(10, order); // old pipeline, step 10
  const step11 = legacyStep(11, order); // old pipeline, step 11
  const step12 = legacyStep(12, order); // old pipeline, step 12
  const step13 = legacyStep(13, order); // old pipeline, step 13
  const step14 = legacyStep(14, order); // old pipeline, step 14
  const step15 = legacyStep(15, order); // old pipeline, step 15
  const step16 = legacyStep(16, order); // old pipeline, step 16
  const step17 = legacyStep(17, order); // old pipeline, step 17
  const step18 = legacyStep(18, order); // old pipeline, step 18
  const step19 = legacyStep(19, order); // old pipeline, step 19
  const step20 = legacyStep(20, order); // old pipeline, step 20
  const step21 = legacyStep(21, order); // old pipeline, step 21
  const step22 = legacyStep(22, order); // old pipeline, step 22
  const step23 = legacyStep(23, order); // old pipeline, step 23
  const step24 = legacyStep(24, order); // old pipeline, step 24
  const step25 = legacyStep(25, order); // old pipeline, step 25
  const step26 = legacyStep(26, order); // old pipeline, step 26
  const step27 = legacyStep(27, order); // old pipeline, step 27
  const step28 = legacyStep(28, order); // old pipeline, step 28
  const step29 = legacyStep(29, order); // old pipeline, step 29
  const step30 = legacyStep(30, order); // old pipeline, step 30
  const step31 = legacyStep(31, order); // old pipeline, step 31
  const step32 = legacyStep(32, order); // old pipeline, step 32
  const step33 = legacyStep(33, order); // old pipeline, step 33
  const step34 = legacyStep(34, order); // old pipeline, step 34
  const step35 = legacyStep(35, order); // old pipeline, step 35
  const step36 = legacyStep(36, order); // old pipeline, step 36
  const step37 = legacyStep(37, order); // old pipeline, step 37
  const step38 = legacyStep(38, order); // old pipeline, step 38
  const step39 = legacyStep(39, order); // old pipeline, step 39
  const step40 = legacyStep(40, order); // old pipeline, step 40
  const step41 = legacyStep(41, order); // old pipeline, step 41
  const step42 = legacyStep(42, order); // old pipeline, step 42
  const step43 = legacyStep(43, order); // old pipeline, step 43
  const step44 = legacyStep(44, order); // old pipeline, step 44
  const step45 = legacyStep(45, order); // old pipeline, step 45
  const step46 = legacyStep(46, order); // old pipeline, step 46
  const step47 = legacyStep(47, order); // old pipeline, step 47
  const step48 = legacyStep(48, order); // old pipeline, step 48
  const step49 = legacyStep(49, order); // old pipeline, step 49
  const step50 = legacyStep(50, order); // old pipeline, step 50
  const step51 = legacyStep(51, order); // old pipeline, step 51
  const step52 = legacyStep(52, order); // old pipeline, step 52
  const step53 = legacyStep(53, order); // old pipeline, step 53
  const step54 = legacyStep(54, order); // old pipeline, step 54
  const step55 = legacyStep(55, order); // old pipeline, step 55
  const step56 = legacyStep(56, order); // old pipeline, step 56
  const step57 = legacyStep(57, order); // old pipeline, step 57
  const step58 = legacyStep(58, order); // old pipeline, step 58
  return legacyFinish(order);
}

/** Puts a settled order back: unchanged by this PR. */
export function refund(receipt: Receipt): Receipt {
  const entry = ledger.reverse(receipt.id);
  return { ...receipt, total: -receipt.total, entry };
}
