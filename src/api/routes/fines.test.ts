import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { testApp } from "../../../test/app";

describe("fine routes", () => {
  let app: Awaited<ReturnType<typeof testApp>>;

  beforeEach(async () => {
    app = await testApp({ today: "2025-03-20" });
  });

  it("lists charged fines and what open loans are accruing", async () => {
    const member = await app.seed.member();
    await app.seed.loan({ member, due: "2025-03-10" });
    await app.seed.fine({ member, amountCents: 300 });
    const res = await request(app.server).get("/api/members/" + member.id + "/fines");
    expect(res.status).toBe(200);
    expect(res.body.owedCents).toBe(300);
    expect(res.body.accruing).toEqual([expect.objectContaining({ days: 8, amountCents: 200 })]);
    expect(res.body.blocked).toBe(false);
  });

  it("blocks borrowing from the cap on", async () => {
    const member = await app.seed.member();
    await app.seed.fine({ member, amountCents: 1000 });
    const res = await request(app.server).get("/api/members/" + member.id + "/fines");
    expect(res.body.blocked).toBe(true);
  });

  it("pays a fine once", async () => {
    const member = await app.seed.member();
    const fine = await app.seed.fine({ member, amountCents: 300 });
    expect((await request(app.server).post("/api/fines/" + fine.id + "/pay")).status).toBe(200);
    expect((await request(app.server).post("/api/fines/" + fine.id + "/pay")).status).toBe(409);
  });

  it("lets only the desk waive", async () => {
    const member = await app.seed.member();
    const fine = await app.seed.fine({ member, amountCents: 300 });
    expect((await request(app.server).post("/api/fines/" + fine.id + "/waive")).status).toBe(403);
    const res = await request(app.server)
      .post("/api/fines/" + fine.id + "/waive")
      .set("authorization", "Bearer " + app.deskToken);
    expect(res.status).toBe(200);
    expect(res.body.waivedBy).toBe("desk:test");
  });

  it("charges a late return when the book comes back", async () => {
    const member = await app.seed.member();
    const loan = await app.seed.loan({ member, due: "2025-03-14" });
    const res = await request(app.server).post("/api/loans/" + loan.id + "/return");
    expect(res.body.fine).toMatchObject({ amountCents: 125, reason: "late" });
  });
});
