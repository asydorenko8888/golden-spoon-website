"use client";

import { useState } from "react";
import MenuImageField from "@/components/admin/menus/MenuImageField";
import { createEmptyLunchPackage } from "@/lib/menus/content";

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none focus:border-[#B5935A]";

function Field({ id, label, children }) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-[0.68rem] font-medium tracking-[0.12em] text-neutral-500 uppercase">
        {label}
      </span>
      {children}
    </label>
  );
}

function sortByOrder(items) {
  return [...items].sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0));
}

export default function CorporateLunchPackagesManager({
  packages,
  onChange,
  onError,
}) {
  const [editingId, setEditingId] = useState(null);
  const ordered = sortByOrder(packages);

  function updatePackages(nextPackages) {
    onChange(
      nextPackages.map((item, index) => ({
        ...item,
        sortOrder: index,
      })),
    );
  }

  function updatePackage(id, updates) {
    updatePackages(
      ordered.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    );
  }

  function movePackage(id, direction) {
    const index = ordered.findIndex((item) => item.id === id);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= ordered.length) return;
    const next = [...ordered];
    const [moved] = next.splice(index, 1);
    next.splice(nextIndex, 0, moved);
    updatePackages(next);
  }

  function addPackage() {
    const item = createEmptyLunchPackage(crypto.randomUUID(), ordered.length);
    updatePackages([...ordered, item]);
    setEditingId(item.id);
  }

  function deletePackage(id) {
    const item = ordered.find((entry) => entry.id === id);
    if (!item) return;
    if (
      !window.confirm(
        `Delete “${item.name || "this package"}”? This cannot be undone.`,
      )
    ) {
      return;
    }
    updatePackages(ordered.filter((entry) => entry.id !== id));
    if (editingId === id) setEditingId(null);
  }

  return (
    <div className="space-y-4">
      {ordered.map((item, index) => {
        const editing = editingId === item.id;

        return (
          <div
            key={item.id}
            className="rounded-lg border border-neutral-200 bg-neutral-50/70 p-4"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="h-20 w-28 shrink-0 overflow-hidden rounded border border-neutral-200 bg-white">
                {item.image?.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image.src}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[0.62rem] tracking-wide text-neutral-400 uppercase">
                    No image
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-neutral-900">
                  {item.name || "Untitled package"}
                </p>
                <p className="mt-0.5 truncate text-xs text-neutral-500">
                  {item.active === false ? "Hidden" : "Visible"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setEditingId(editing ? null : item.id)}
                  className="rounded-md border border-neutral-300 px-3 py-1.5 text-[0.62rem] font-medium tracking-[0.14em] text-neutral-700 uppercase"
                >
                  {editing ? "Close" : "Edit"}
                </button>
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => movePackage(item.id, -1)}
                  className="rounded-md border border-neutral-300 px-3 py-1.5 text-[0.62rem] font-medium tracking-[0.14em] text-neutral-700 uppercase disabled:opacity-40"
                >
                  Move up
                </button>
                <button
                  type="button"
                  disabled={index === ordered.length - 1}
                  onClick={() => movePackage(item.id, 1)}
                  className="rounded-md border border-neutral-300 px-3 py-1.5 text-[0.62rem] font-medium tracking-[0.14em] text-neutral-700 uppercase disabled:opacity-40"
                >
                  Move down
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updatePackage(item.id, { active: item.active === false })
                  }
                  className="rounded-md border border-neutral-300 px-3 py-1.5 text-[0.62rem] font-medium tracking-[0.14em] text-neutral-700 uppercase"
                >
                  {item.active === false ? "Show" : "Hide"}
                </button>
                <button
                  type="button"
                  onClick={() => deletePackage(item.id)}
                  className="rounded-md border border-neutral-300 px-3 py-1.5 text-[0.62rem] font-medium tracking-[0.14em] text-neutral-700 uppercase"
                >
                  Delete
                </button>
              </div>
            </div>

            {editing ? (
              <div className="mt-4 space-y-4 border-t border-neutral-200 pt-4">
                <Field id={`lunch-${item.id}-name`} label="Package name">
                  <input
                    id={`lunch-${item.id}-name`}
                    type="text"
                    value={item.name}
                    onChange={(event) =>
                      updatePackage(item.id, { name: event.target.value })
                    }
                    className={inputClass}
                  />
                </Field>
                <Field id={`lunch-${item.id}-tagline`} label="Package line">
                  <input
                    id={`lunch-${item.id}-tagline`}
                    type="text"
                    value={item.tagline}
                    onChange={(event) =>
                      updatePackage(item.id, { tagline: event.target.value })
                    }
                    className={inputClass}
                  />
                </Field>
                <Field id={`lunch-${item.id}-description`} label="Package description">
                  <textarea
                    id={`lunch-${item.id}-description`}
                    rows={3}
                    value={item.description}
                    onChange={(event) =>
                      updatePackage(item.id, { description: event.target.value })
                    }
                    className={inputClass}
                  />
                </Field>
                <label className="flex items-center gap-2 text-sm text-neutral-700">
                  <input
                    type="checkbox"
                    checked={item.active !== false}
                    onChange={(event) =>
                      updatePackage(item.id, { active: event.target.checked })
                    }
                  />
                  Visible on the public Menus page
                </label>
                <MenuImageField
                  id={`lunch-${item.id}-image`}
                  image={item.image}
                  folder={`corporate/${item.id}`}
                  onChange={(image) => updatePackage(item.id, { image })}
                  onError={onError}
                />
              </div>
            ) : null}
          </div>
        );
      })}

      <button
        type="button"
        onClick={addPackage}
        className="rounded-md border border-neutral-300 px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-neutral-700 uppercase"
      >
        Add package
      </button>
    </div>
  );
}
