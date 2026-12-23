// Simulates many patients booking one slot. Each request reads "is it free?" and writes a moment later.
// Without a database constraint, every request that read before the first write also succeeds.

export type Request = { check: number; write: number; result: "booked" | "refused" };

export function simulateRace(count: number, constraint: boolean, random: () => number = Math.random): Request[] {
  const reqs = Array.from({ length: count }, () => {
    const check = random() * 600;
    return { check, write: check + 20 + random() * 80 };
  });
  const order = reqs.map((_, i) => i).sort((a, b) => reqs[a].write - reqs[b].write);
  const firstWrite = reqs[order[0]].write;
  return reqs.map((r, i) => {
    const sawFree = r.check < firstWrite;
    const wins = constraint ? i === order[0] : sawFree;
    return { ...r, result: wins ? "booked" : "refused" };
  });
}
