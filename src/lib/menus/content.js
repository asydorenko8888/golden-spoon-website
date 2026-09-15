import { menusPage } from "@/data/siteContent";

export const MENUS_CONTENT_ID = "menus";

const INTRO_FAN_IMAGE = {
  src: "/images/menus/menu-fan.png",
  alt: "Golden Spoon Classic Celebration, Premium Celebration, and Yacht Collection menu cards.",
  width: 1536,
  height: 1024,
  storagePath: "",
};

function textOrFallback(value, fallback) {
  return typeof value === "string" && value.trim() !== "" ? value : fallback;
}

function stringOrEmpty(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function linesFromCopy(copy, fallbackLines) {
  if (typeof copy !== "string" || copy.trim() === "") {
    return fallbackLines;
  }

  const lines = copy.split("\n").map((line) => line.trimEnd()).filter(Boolean);
  return lines.length > 0 ? lines : fallbackLines;
}

function defaultImage(image) {
  return {
    src: image?.src || "",
    alt: image?.alt || "",
    width: image?.width || 0,
    height: image?.height || 0,
    storagePath: image?.storagePath || "",
    slot: image?.slot,
  };
}

function mergeImage(stored, fallback) {
  const image = stored && typeof stored === "object" ? stored : {};
  const next = defaultImage({
    src: textOrFallback(image.src, fallback.src),
    alt: textOrFallback(image.alt, fallback.alt),
    width: Number(image.width) > 0 ? Number(image.width) : fallback.width,
    height: Number(image.height) > 0 ? Number(image.height) : fallback.height,
    storagePath: stringOrEmpty(image.storagePath, fallback.storagePath || ""),
    slot: fallback.slot,
  });

  if (!fallback.slot) {
    delete next.slot;
  }

  return next;
}

function publicImage(image) {
  const next = {
    src: image.src,
    alt: image.alt,
  };

  if (image.width) next.width = image.width;
  if (image.height) next.height = image.height;
  if (image.slot) next.slot = image.slot;

  return next;
}

function sortMenuItems(items) {
  return [...items].sort((left, right) => {
    const order = (left.sortOrder ?? 0) - (right.sortOrder ?? 0);
    if (order !== 0) return order;
    return String(left.title || "").localeCompare(String(right.title || ""));
  });
}

function visibleMenuItems(items) {
  return sortMenuItems(items).filter(
    (item) => item.active !== false && item.image?.src,
  );
}

function defaultYachtItems() {
  return menusPage.yacht.collections.map((item, index) => ({
    id: item.id,
    eyebrow: "",
    title: item.title,
    description: "",
    price: item.price,
    minimum: item.minimum ?? "",
    image: defaultImage(item.image),
    sortOrder: index,
    active: true,
    seeded: true,
  }));
}

function defaultCelebrationItems() {
  return menusPage.celebrations.items.map((item, index) => ({
    id: index === 0 ? "classic" : "premium",
    eyebrow: "",
    title: item.title,
    description: "",
    price: item.price,
    minimum: "",
    image: defaultImage(item.image),
    sortOrder: index,
    active: true,
    seeded: true,
  }));
}

function defaultCustomEventItems() {
  return menusPage.customEvents.map((section, index) => ({
    id: ["miss-universe-cocktail", "beauty-lounge", "fashion-4-ukraine", "world-vyshyvanka"][
      index
    ],
    eyebrow: section.eyebrow || "",
    title: section.items[0].title,
    description: section.context || "",
    price: "",
    minimum: "",
    image: defaultImage(section.items[0].image),
    sortOrder: index,
    active: true,
    seeded: true,
  }));
}

function mergeMenuItem(stored, fallback) {
  const item = stored && typeof stored === "object" ? stored : {};

  return {
    id: textOrFallback(item.id, fallback.id),
    eyebrow: stringOrEmpty(item.eyebrow, fallback.eyebrow),
    title: textOrFallback(item.title, fallback.title),
    description: stringOrEmpty(item.description, fallback.description),
    price: stringOrEmpty(item.price, fallback.price),
    minimum: stringOrEmpty(item.minimum, fallback.minimum),
    image: mergeImage(item.image, fallback.image),
    sortOrder:
      Number.isFinite(Number(item.sortOrder)) && Number(item.sortOrder) >= 0
        ? Number(item.sortOrder)
        : fallback.sortOrder,
    active: typeof item.active === "boolean" ? item.active : fallback.active,
    seeded: fallback.seeded === true,
  };
}

function mergeMenuItems(storedItems, defaults) {
  if (!Array.isArray(storedItems) || storedItems.length === 0) {
    return defaults;
  }

  const defaultsById = new Map(defaults.map((item) => [item.id, item]));

  return storedItems.map((item, index) => {
    const fallback =
      defaultsById.get(item?.id) ||
      createEmptyMenuItem(`item-${index + 1}`, index, false);
    return mergeMenuItem(item, fallback);
  });
}

export function createEmptyMenuItem(id, sortOrder, seeded = false) {
  return {
    id,
    eyebrow: "",
    title: "New menu",
    description: "",
    price: "",
    minimum: "",
    image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
    sortOrder,
    active: true,
    seeded,
  };
}

export function createEmptyLunchSelection(id, sortOrder) {
  return {
    id,
    name: "New menu selection",
    description: "",
    price: "",
    image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
    sortOrder,
  };
}

export function createEmptyLunchAddOn(id, sortOrder) {
  return {
    id,
    name: "New add-on",
    description: "",
    price: "",
    sortOrder,
  };
}

export function createEmptyLunchPackage(id, sortOrder, seeded = false) {
  return {
    id,
    name: "New lunch package",
    tagline: "",
    description: "",
    image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
    minimumOrder: "",
    minimumPerSelection: "",
    sortOrder,
    active: true,
    seeded,
    selections: [],
    addOns: [],
  };
}

function mergeLunchSelection(stored, fallback) {
  const item = stored && typeof stored === "object" ? stored : {};

  return {
    id: textOrFallback(item.id, fallback.id),
    name: textOrFallback(item.name, fallback.name),
    description: stringOrEmpty(item.description, fallback.description),
    price: stringOrEmpty(item.price, fallback.price),
    image: mergeImage(item.image, fallback.image),
    sortOrder:
      Number.isFinite(Number(item.sortOrder)) && Number(item.sortOrder) >= 0
        ? Number(item.sortOrder)
        : fallback.sortOrder,
  };
}

function mergeLunchAddOn(stored, fallback) {
  const item = stored && typeof stored === "object" ? stored : {};

  return {
    id: textOrFallback(item.id, fallback.id),
    name: textOrFallback(item.name, fallback.name),
    description: stringOrEmpty(item.description, fallback.description),
    price: stringOrEmpty(item.price, fallback.price),
    sortOrder:
      Number.isFinite(Number(item.sortOrder)) && Number(item.sortOrder) >= 0
        ? Number(item.sortOrder)
        : fallback.sortOrder,
  };
}

function mergeLunchList(storedItems, defaults, mergeItem, createEmpty) {
  if (!Array.isArray(storedItems)) {
    return defaults;
  }

  const defaultsById = new Map(defaults.map((item) => [item.id, item]));

  return storedItems.map((item, index) => {
    const fallback =
      defaultsById.get(item?.id) || createEmpty(`item-${index + 1}`, index);
    return mergeItem(item, fallback);
  });
}

function mergeLunchPackage(stored, fallback) {
  const item = stored && typeof stored === "object" ? stored : {};

  return {
    id: textOrFallback(item.id, fallback.id),
    name: textOrFallback(item.name, fallback.name),
    tagline: stringOrEmpty(item.tagline, fallback.tagline),
    description: stringOrEmpty(item.description, fallback.description),
    image: mergeImage(item.image, fallback.image),
    minimumOrder: stringOrEmpty(item.minimumOrder, fallback.minimumOrder),
    minimumPerSelection: stringOrEmpty(
      item.minimumPerSelection,
      fallback.minimumPerSelection,
    ),
    sortOrder:
      Number.isFinite(Number(item.sortOrder)) && Number(item.sortOrder) >= 0
        ? Number(item.sortOrder)
        : fallback.sortOrder,
    active: typeof item.active === "boolean" ? item.active : fallback.active,
    seeded: fallback.seeded === true,
    selections: mergeLunchList(
      item.selections,
      fallback.selections,
      mergeLunchSelection,
      createEmptyLunchSelection,
    ),
    addOns: mergeLunchList(
      item.addOns,
      fallback.addOns,
      mergeLunchAddOn,
      createEmptyLunchAddOn,
    ),
  };
}

function mergeLunchPackages(storedPackages, defaults) {
  if (!Array.isArray(storedPackages)) {
    return defaults;
  }

  const defaultsById = new Map(defaults.map((item) => [item.id, item]));

  return storedPackages.map((item, index) => {
    const fallback =
      defaultsById.get(item?.id) ||
      createEmptyLunchPackage(`package-${index + 1}`, index, false);
    return mergeLunchPackage(item, fallback);
  });
}

function defaultCorporateLunchPackages() {
  const lemonade = {
    id: "signature-blueberry-lemonade",
    name: "Signature Blueberry Lemonade",
    description:
      "A refreshing touch for a brighter workday. Fresh blueberries • lemon • honey • mint. No concentrates.",
    price: "$4.50 each",
    sortOrder: 0,
  };

  return [
    {
      id: "corporate-team-lunch",
      name: "Corporate Team Lunch",
      tagline: "Fresh • Balanced • Made for the Workday",
      description:
        "Wholesome, flavorful meals to keep your team energized and productive.",
      image: defaultImage({
        src: "/images/menus/corporate-team-lunch.jpg",
        alt: "Golden Spoon Corporate Team Lunch menu.",
        width: 1024,
        height: 682,
      }),
      minimumOrder: "Minimum order: 10 lunches",
      minimumPerSelection: "Minimum 5 per menu selection",
      sortOrder: 0,
      active: true,
      seeded: true,
      selections: [
        {
          id: "golden-herb-chicken",
          name: "Golden Herb Chicken",
          description:
            "Herb-marinated chicken, roasted baby potatoes, fresh vegetables and our signature herb sauce.",
          price: "$18.95 per person",
          image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
          sortOrder: 0,
        },
        {
          id: "turkey-meatballs",
          name: "Turkey Meatballs",
          description:
            "Juicy turkey meatballs, Mediterranean herb couscous, roasted vegetables and Golden Spoon Signature Herb Sauce.",
          price: "$19.95 per person",
          image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
          sortOrder: 1,
        },
        {
          id: "mediterranean-chicken-wrap",
          name: "Mediterranean Chicken Wrap",
          description:
            "Grilled chicken, fresh vegetables, feta, greens and our signature sauce, served with a Mediterranean side salad.",
          price: "$18.95 per person",
          image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
          sortOrder: 2,
        },
        {
          id: "mediterranean-quinoa-bowl",
          name: "Mediterranean Quinoa Bowl",
          description:
            "Nutrient-rich quinoa, chickpeas, fresh vegetables, feta, olives and Golden Spoon Signature Mediterranean Sauce.",
          price: "$18.95 per person",
          image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
          sortOrder: 3,
        },
      ],
      addOns: [{ ...lemonade }],
    },
    {
      id: "signature-european-lunch-box",
      name: "Signature European Lunch Box",
      tagline: "Elevated • European-Inspired • Made for the Workday",
      description:
        "A refined lunch experience with fresh ingredients, European flavors and effortless style.",
      image: defaultImage({
        src: "/images/menus/signature-european-lunch-box.jpg",
        alt: "Golden Spoon Signature European Lunch Box menu.",
        width: 1024,
        height: 682,
      }),
      minimumOrder: "Minimum order: 10 lunches",
      minimumPerSelection: "Minimum 5 per menu selection",
      sortOrder: 1,
      active: true,
      seeded: true,
      selections: [
        {
          id: "mediterranean-herb-chicken",
          name: "Mediterranean Herb Chicken",
          description:
            "Herb-roasted chicken • Lemon-Herb Orzo • French green beans • Golden Spoon Signature Herb Sauce",
          price: "$22.95 per person",
          image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
          sortOrder: 0,
        },
        {
          id: "european-slow-roasted-beef-brioche",
          name: "European Slow-Roasted Beef Brioche",
          description:
            "Slow-roasted beef • brioche • Gruyère • caramelized onions • arugula • Golden Spoon Signature Herb Sauce • French Green Bean & Potato Salad • Mediterranean Lemon Dressing",
          price: "$24.95 per person",
          image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
          sortOrder: 1,
        },
        {
          id: "herb-roasted-salmon",
          name: "Herb-Roasted Salmon",
          description:
            "Herb-roasted salmon • Lemon-Herb Orzo • roasted asparagus • Golden Spoon Signature Sauce",
          price: "$25.95 per person",
          image: defaultImage({ src: "", alt: "", width: 0, height: 0 }),
          sortOrder: 2,
        },
      ],
      addOns: [{ ...lemonade, id: "signature-blueberry-lemonade-box" }],
    },
  ];
}

export function getDefaultMenusForm() {
  return {
    hero: {
      eyebrow: menusPage.hero.eyebrow,
      headingLine1: menusPage.hero.heading[0],
      headingLine2: menusPage.hero.heading[1],
      copy: menusPage.hero.copy,
      image: defaultImage(menusPage.hero.image),
    },
    strip: menusPage.strip.map((item) => ({
      title: item.title,
      copy: item.lines.join("\n"),
    })),
    intro: {
      headingLine1: menusPage.intro.heading[0],
      headingLine2: menusPage.intro.heading[1],
      copy: menusPage.intro.copy,
      priceGuidance: menusPage.intro.priceGuidance,
      image: defaultImage(INTRO_FAN_IMAGE),
    },
    yacht: {
      eyebrow: menusPage.yacht.eyebrow,
      attendantNote: menusPage.yacht.attendantNote,
      items: defaultYachtItems(),
    },
    celebrations: {
      eyebrow: menusPage.celebrations.eyebrow,
      copy: menusPage.celebrations.copy,
      note: menusPage.celebrations.note,
      items: defaultCelebrationItems(),
    },
    customEvents: {
      items: defaultCustomEventItems(),
    },
    corporateLunches: {
      eyebrow: "Corporate Lunches & Office Catering",
      copy: "Fresh, thoughtfully prepared lunches for office teams, meetings and business gatherings. Choose from our curated lunch packages, with flexible menu selections designed for convenient workplace ordering.",
      ctaLabel: "Inquire About Corporate Lunches",
      ctaHref: "/contact?eventType=corporate-lunch#inquiry",
      packages: defaultCorporateLunchPackages(),
    },
  };
}

export function mergeMenusForm(stored) {
  const defaults = getDefaultMenusForm();
  const data = stored && typeof stored === "object" ? stored : {};
  const hero = data.hero && typeof data.hero === "object" ? data.hero : {};
  const strip = Array.isArray(data.strip) ? data.strip : [];
  const intro = data.intro && typeof data.intro === "object" ? data.intro : {};
  const yacht = data.yacht && typeof data.yacht === "object" ? data.yacht : {};
  const celebrations =
    data.celebrations && typeof data.celebrations === "object"
      ? data.celebrations
      : {};
  const customEvents =
    data.customEvents && typeof data.customEvents === "object"
      ? data.customEvents
      : {};
  const corporateLunches =
    data.corporateLunches && typeof data.corporateLunches === "object"
      ? data.corporateLunches
      : {};

  return {
    hero: {
      eyebrow: textOrFallback(hero.eyebrow, defaults.hero.eyebrow),
      headingLine1: textOrFallback(hero.headingLine1, defaults.hero.headingLine1),
      headingLine2: textOrFallback(hero.headingLine2, defaults.hero.headingLine2),
      copy: textOrFallback(hero.copy, defaults.hero.copy),
      image: mergeImage(hero.image, defaults.hero.image),
    },
    strip: defaults.strip.map((item, index) => ({
      title: textOrFallback(strip[index]?.title, item.title),
      copy: textOrFallback(strip[index]?.copy, item.copy),
    })),
    intro: {
      headingLine1: textOrFallback(intro.headingLine1, defaults.intro.headingLine1),
      headingLine2: textOrFallback(intro.headingLine2, defaults.intro.headingLine2),
      copy: textOrFallback(intro.copy, defaults.intro.copy),
      priceGuidance: textOrFallback(
        intro.priceGuidance,
        defaults.intro.priceGuidance,
      ),
      image: mergeImage(intro.image, defaults.intro.image),
    },
    yacht: {
      eyebrow: textOrFallback(yacht.eyebrow, defaults.yacht.eyebrow),
      attendantNote: textOrFallback(
        yacht.attendantNote,
        defaults.yacht.attendantNote,
      ),
      items: mergeMenuItems(yacht.items, defaults.yacht.items),
    },
    celebrations: {
      eyebrow: textOrFallback(celebrations.eyebrow, defaults.celebrations.eyebrow),
      copy: textOrFallback(celebrations.copy, defaults.celebrations.copy),
      note: textOrFallback(celebrations.note, defaults.celebrations.note),
      items: mergeMenuItems(celebrations.items, defaults.celebrations.items),
    },
    customEvents: {
      items: mergeMenuItems(customEvents.items, defaults.customEvents.items),
    },
    corporateLunches: {
      eyebrow: textOrFallback(
        corporateLunches.eyebrow,
        defaults.corporateLunches.eyebrow,
      ),
      copy: textOrFallback(corporateLunches.copy, defaults.corporateLunches.copy),
      ctaLabel: textOrFallback(
        corporateLunches.ctaLabel,
        defaults.corporateLunches.ctaLabel,
      ),
      ctaHref: textOrFallback(
        corporateLunches.ctaHref,
        defaults.corporateLunches.ctaHref,
      ),
      packages: mergeLunchPackages(
        corporateLunches.packages,
        defaults.corporateLunches.packages,
      ),
    },
  };
}

export function applyMenusForm(form) {
  const merged = mergeMenusForm(form);

  return {
    hero: {
      ...menusPage.hero,
      eyebrow: merged.hero.eyebrow,
      heading: [merged.hero.headingLine1, merged.hero.headingLine2],
      copy: merged.hero.copy,
      image: {
        ...menusPage.hero.image,
        ...publicImage(merged.hero.image),
        slot: menusPage.hero.image.slot,
      },
    },
    strip: menusPage.strip.map((item, index) => ({
      ...item,
      title: merged.strip[index].title,
      lines: linesFromCopy(merged.strip[index].copy, item.lines),
    })),
    intro: {
      heading: [merged.intro.headingLine1, merged.intro.headingLine2],
      copy: merged.intro.copy,
      priceGuidance: merged.intro.priceGuidance,
      image: publicImage(merged.intro.image),
    },
    yacht: {
      eyebrow: merged.yacht.eyebrow,
      attendantNote: merged.yacht.attendantNote,
      collections: visibleMenuItems(merged.yacht.items).map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        minimum: item.minimum,
        image: publicImage(item.image),
      })),
    },
    celebrations: {
      eyebrow: merged.celebrations.eyebrow,
      copy: merged.celebrations.copy,
      note: merged.celebrations.note,
      items: visibleMenuItems(merged.celebrations.items).map((item) => ({
        title: item.title,
        price: item.price,
        image: publicImage(item.image),
      })),
    },
    customEvents: visibleMenuItems(merged.customEvents.items).map((item) => ({
      eyebrow: item.eyebrow,
      context: item.description,
      note: "",
      layout: "pair",
      items: [
        {
          title: item.title,
          image: publicImage(item.image),
        },
      ],
    })),
    corporateLunches: {
      eyebrow: merged.corporateLunches.eyebrow,
      copy: merged.corporateLunches.copy,
      ctaLabel: merged.corporateLunches.ctaLabel,
      ctaHref: merged.corporateLunches.ctaHref,
      packages: [...merged.corporateLunches.packages]
        .sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0))
        .filter((item) => item.active !== false)
        .map((item) => ({
          id: item.id,
          name: item.name,
          tagline: item.tagline,
          description: item.description,
          image: publicImage(item.image),
          minimumOrder: item.minimumOrder,
          minimumPerSelection: item.minimumPerSelection,
          selections: [...item.selections]
            .sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0))
            .map((selection) => ({
              id: selection.id,
              name: selection.name,
              description: selection.description,
              price: selection.price,
              image: publicImage(selection.image),
            })),
          addOns: [...item.addOns]
            .sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0))
            .map((addOn) => ({
              id: addOn.id,
              name: addOn.name,
              description: addOn.description,
              price: addOn.price,
            })),
        })),
    },
    disclaimer: menusPage.disclaimer,
    cta: menusPage.cta,
  };
}
