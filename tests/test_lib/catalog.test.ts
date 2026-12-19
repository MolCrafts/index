import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "@rstest/core";
import { ecosystemItems } from "@/lib/ecosystem";
import { en } from "@/lib/home/copy/en";
import { APPLICATIONS, applicationHref, applicationStatus, resolveHomeHash } from "@/lib/home/data";
import { localizeStatus } from "@/lib/i18n/catalogCopy";
import { PACKAGE_INSTALL, packageGithubHref } from "@/lib/packages";
import { PRODUCT_ACCENTS } from "@/lib/productAccents";
import { FEATURED_LINKS, PRODUCT_SLUGS } from "@/lib/routes";
import { routes as ogRoutes } from "../../scripts/og-meta";

/**
 * Product marketing pages are retired. Every catalog slug must still have an
 * accent, an install record, a GitHub href, and a Pages redirect — a missing
 * one is valid TypeScript and a 404 or a dead Explore link.
 */

const ROOT = resolve(__dirname, "../..");
const read = (rel: string) => readFileSync(resolve(ROOT, rel), "utf8");

describe("product catalog registration", () => {
  for (const slug of PRODUCT_SLUGS) {
    it(`${slug} has an accent entry`, () => {
      expect(Object.keys(PRODUCT_ACCENTS)).toContain(slug);
    });

    it(`${slug} has an install entry`, () => {
      expect(Object.keys(PACKAGE_INSTALL)).toContain(slug);
    });

    it(`${slug} is listed in the public catalog, or kept off it on purpose`, () => {
      if (
        slug === "molcfg" ||
        slug === "mollog" ||
        slug === "molrec" ||
        slug === "molexp" ||
        slug === "molrs"
      ) {
        expect(ecosystemItems.some((item) => item.href.endsWith(`/${slug}`))).toBe(false);
        return;
      }
      expect(ecosystemItems.some((item) => item.href === packageGithubHref(slug))).toBe(true);
    });

    it(`${slug} is redirected off the site`, () => {
      const redirects = read("public/_redirects");
      expect(redirects).toContain(`/${slug}`);
      expect(redirects).toContain(packageGithubHref(slug));
    });
  }
});

describe("retired product slugs", () => {
  it("sends molrs to molpy, the project that holds the Rust core", () => {
    expect(packageGithubHref("molrs")).toBe(packageGithubHref("molpy"));
    expect(read("public/_redirects")).not.toContain("MolCrafts/molrs");
    expect(ecosystemItems.map((item) => item.title)).not.toContain("MolRs");
    expect(FEATURED_LINKS.map((link) => link.label)).not.toContain("MolRs");
  });

  it("sends molexp to molab, its current name", () => {
    expect(packageGithubHref("molexp")).toBe(packageGithubHref("molab"));
    expect(read("public/_redirects")).not.toContain("MolCrafts/molexp");
  });
});

describe("catalog integrity", () => {
  it("has no accent entry for a product that is not catalogued", () => {
    const routed = new Set<string>(PRODUCT_SLUGS);
    expect(Object.keys(PRODUCT_ACCENTS).filter((k) => !routed.has(k))).toEqual([]);
  });

  it("points every ecosystem item at a MolCrafts GitHub repo", () => {
    const broken = ecosystemItems.filter(
      (i) => !i.external || !i.href.startsWith("https://github.com/MolCrafts/"),
    );
    expect(broken.map((i) => i.href)).toEqual([]);
  });

  it("gives every ecosystem item the copy the homepage renders", () => {
    const incomplete = ecosystemItems
      .filter((i) => !i.title || !i.role || !i.description || !i.color)
      .map((i) => i.href);
    expect(incomplete).toEqual([]);
  });

  it("keeps ecosystem entries unique by href", () => {
    const hrefs = ecosystemItems.map((i) => i.href);
    expect(hrefs).toEqual([...new Set(hrefs)]);
  });

  it("prerenders the homepage and formulation pilot, leaving product slugs as redirects", () => {
    expect(ogRoutes.map((r) => r.path)).toEqual(["/", "/pilot/"]);
    expect(read("src/App.tsx")).not.toMatch(/Landing/);
    expect(read("src/pages/index.ts")).not.toMatch(/Landing/);
  });
});

describe("homepage application stage", () => {
  it("names only catalogued product slugs", () => {
    const routed = new Set<string>(PRODUCT_SLUGS);
    expect(APPLICATIONS.map((a) => a.key).filter((key) => !routed.has(key))).toEqual([]);
  });

  it("derives every href from the GitHub repo", () => {
    for (const app of APPLICATIONS) {
      expect(applicationHref(app.key)).toBe(packageGithubHref(app.key));
    }
  });

  it("opens each stage entry on its repository and keeps registry status", () => {
    const stage = read("src/components/home/applications/ApplicationStage.tsx");
    expect(stage).toContain("applicationHref");
    expect(applicationStatus("molpy")).toBeUndefined();
    expect(applicationStatus("molq")).toBeUndefined();
    expect(applicationStatus("tack")).toBe("In development");
    expect(applicationStatus("molab")).toBe("In development");
    expect(applicationStatus("molnex")).toBe("In development");
    expect(applicationStatus("atomiverse")).toBe("Preparing release");
    expect(localizeStatus("In development", "zh")).toBe("开发中");
    expect(localizeStatus("Preparing release", "sv")).toBe("Förbereder release");
  });

  it("gives every entry the copy the stage renders", () => {
    for (const app of APPLICATIONS) {
      const copy = en.projects.items[app.key];
      expect(copy.description.length).toBeGreaterThan(0);
      const catalogEntry = ecosystemItems.find((item) => item.href === applicationHref(app.key));
      expect(copy.description).toBe(catalogEntry?.description);
    }
  });

  it("resolves retired hashes onto the live blocks", () => {
    expect(resolveHomeHash("contact")).toBe("collaboration");
    expect(resolveHomeHash("#projects")).toBe("applications");
    expect(resolveHomeHash("what-we-do")).toBe("solutions");
    expect(resolveHomeHash("newsletter")).toBe("trust");
    expect(resolveHomeHash("applications")).toBe("applications");
    expect(resolveHomeHash("missing")).toBeNull();
  });

  it("keeps the roster in the order the operator fixed", () => {
    expect(APPLICATIONS.map((a) => a.key)).toEqual([
      "molpy",
      "molpack",
      "molvis",
      "molab",
      "molnex",
      "atomiverse",
      "molq",
      "tack",
    ]);
  });
});
