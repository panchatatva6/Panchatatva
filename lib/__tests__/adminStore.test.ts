import { beforeEach, describe, expect, it } from "vitest";
import { deleteRow, fetchRows, isLive, saveRow, uid } from "../adminStore";
import { dummyProperties, dummyNews } from "../dummy";

describe("adminStore (demo / localStorage mode)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("isLive is false when Supabase is unconfigured", () => {
    expect(isLive()).toBe(false);
  });

  it("seeds from dummy data on first read", async () => {
    const rows = await fetchRows<(typeof dummyProperties)[number]>("properties", "properties");
    expect(rows.length).toBe(dummyProperties.length);
  });

  it("persists an insert across reads", async () => {
    const row = { ...dummyProperties[0], id: uid(), slug: "new-villa" };
    await saveRow("properties", "properties", row);
    const rows = await fetchRows<(typeof dummyProperties)[number]>("properties", "properties");
    expect(rows.find((r) => r.slug === "new-villa")).toBeDefined();
  });

  it("updates an existing row instead of duplicating", async () => {
    const original = dummyProperties[0];
    const updated = { ...original, title: "Renamed Villa" };
    await saveRow("properties", "properties", updated);
    const rows = await fetchRows<(typeof dummyProperties)[number]>("properties", "properties");
    expect(rows.filter((r) => r.id === original.id).length).toBe(1);
    expect(rows.find((r) => r.id === original.id)?.title).toBe("Renamed Villa");
  });

  it("deletes a row by id", async () => {
    const row = { ...dummyNews[0], id: uid(), slug: "to-delete" };
    await saveRow("news", "news", row);
    await deleteRow("news", "news", row.id);
    const rows = await fetchRows<(typeof dummyNews)[number]>("news", "news");
    expect(rows.find((r) => r.id === row.id)).toBeUndefined();
  });

  it("generates unique ids", () => {
    const a = uid();
    const b = uid();
    expect(a).not.toBe(b);
  });
});
