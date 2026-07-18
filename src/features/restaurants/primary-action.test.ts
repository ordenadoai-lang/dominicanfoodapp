import { describe, it } from "node:test";
import assert from "node:assert/strict";
import type { OutboundLink } from "../../types";
import {
  formatOutboundLinkLabel,
  isThirdPartyMarketplace,
  selectPrimaryAction,
} from "./primary-action";

function link(overrides: Partial<OutboundLink>): OutboundLink {
  return {
    id: "link-1",
    locationId: "loc-1",
    type: "website",
    provider: null,
    label: "Website",
    url: "https://example.com",
    isDirect: false,
    priority: 10,
    active: true,
    ...overrides,
  };
}

describe("selectPrimaryAction", () => {
  it("prefers active direct ordering over third-party links", () => {
    const result = selectPrimaryAction([
      link({
        id: "tp",
        type: "third_party_ordering",
        provider: "DoorDash",
        label: "DoorDash",
        url: "https://doordash.com/store/demo",
        priority: 1,
      }),
      link({
        id: "direct",
        type: "direct_ordering",
        label: "Order online",
        url: "https://restaurant.example/order",
        isDirect: true,
        priority: 5,
      }),
    ]);

    assert.equal(result.kind, "direct_order");
    assert.equal(result.label, "Order Direct");
  });

  it("never returns Order Direct for DoorDash", () => {
    const result = selectPrimaryAction([
      link({
        type: "direct_ordering",
        provider: "DoorDash",
        label: "DoorDash",
        url: "https://doordash.com/store/demo",
        isDirect: true,
      }),
    ]);

    assert.notEqual(result.label, "Order Direct");
    assert.equal(result.kind, "third_party_order");
  });

  it("falls back through reservation, directions, phone, website, instagram", () => {
    assert.equal(
      selectPrimaryAction([
        link({ type: "reservation", label: "Reserve", url: "https://resy.com" }),
      ]).kind,
      "reservation",
    );

    assert.equal(
      selectPrimaryAction([
        link({ type: "directions", label: "Directions", url: "https://maps.example" }),
      ]).kind,
      "directions",
    );

    assert.equal(
      selectPrimaryAction([
        link({ type: "phone", label: "Call", url: "tel:+15555550100" }),
      ]).kind,
      "phone",
    );
  });

  it("returns unavailable when no active links exist", () => {
    const result = selectPrimaryAction([
      link({ active: false, type: "website", url: "https://example.com" }),
    ]);

    assert.equal(result.kind, "unavailable");
    assert.equal(result.href, null);
  });
});

describe("formatOutboundLinkLabel", () => {
  it("labels third-party providers clearly", () => {
    const label = formatOutboundLinkLabel(
      link({
        type: "third_party_ordering",
        provider: "Uber Eats",
        label: "Uber Eats",
        url: "https://ubereats.com",
      }),
    );

    assert.equal(label, "Order on Uber Eats");
    assert.notEqual(label, "Order Direct");
  });
});

describe("isThirdPartyMarketplace", () => {
  it("detects marketplace providers", () => {
    assert.equal(
      isThirdPartyMarketplace(
        link({ provider: "Grubhub", url: "https://grubhub.com" }),
      ),
      true,
    );
  });
});
