import { describe, expect, it } from "vitest";
import { loadMessages } from "@/i18n/messages";

describe("loadMessages", () => {
  it("loads the English namespaces", () => {
    const messages = loadMessages("en-US");

    expect(messages.about.heading).toBe("About Page");
    expect(messages.home.heading).toBe("New Jersey application template");
    expect(messages.notfound.heading).toBe("Page not found");
    expect(messages.common.skipLink).toBe("Skip to main content");
  });

  it("loads the Spanish namespaces", () => {
    expect(loadMessages("es-US").home.heading).toBe("Plantilla de aplicación de New Jersey");
  });
});
