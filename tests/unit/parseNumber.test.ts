import { describe, expect, it } from "vitest";
import { parseNumberDraft } from "../../src/renderer/inspector/parseNumber";

describe("parseNumberDraft", () => {
  it("reads a decimal point", () => {
    expect(parseNumberDraft("0.6")).toBe(0.6);
    expect(parseNumberDraft(" 7.890201 ")).toBe(7.890201);
    expect(parseNumberDraft("-116.5")).toBe(-116.5);
  });

  it("reads a decimal comma as a point instead of stopping at it", () => {
    expect(parseNumberDraft("0,6")).toBe(0.6);
    expect(parseNumberDraft("54,175244")).toBe(54.175244);
    expect(parseNumberDraft(",5")).toBe(0.5);
  });

  it("leaves text with a point alone", () => {
    expect(parseNumberDraft("1.5,3")).toBe(1.5);
  });

  it("keeps whole numbers and rejects text with no number", () => {
    expect(parseNumberDraft("100000")).toBe(100000);
    expect(Number.isNaN(parseNumberDraft(""))).toBe(true);
    expect(Number.isNaN(parseNumberDraft("abc"))).toBe(true);
  });
});
