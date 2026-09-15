"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MenuLightbox from "@/components/menus/MenuLightbox";

function corporateLunchInquiryHref(href) {
  const fallback = "/contact?eventType=corporate-lunch#inquiry";
  if (!href) return fallback;
  if (href.includes("eventType=corporate-lunch")) return href;

  const [path, hash] = href.split("#");
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}eventType=corporate-lunch${hash ? `#${hash}` : "#inquiry"}`;
}

function PackageMenuImage({ image }) {
  const [open, setOpen] = useState(false);
  if (!image?.src) return null;

  const width = Number(image.width) > 0 ? Number(image.width) : 1024;
  const height = Number(image.height) > 0 ? Number(image.height) : 682;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View full size: ${image.alt || "Corporate lunch menu"}`}
        className="block w-full border border-gold/25 bg-[#f6f0e2] p-0 text-left transition-colors hover:border-gold"
      >
        <Image
          src={image.src}
          alt={image.alt || ""}
          width={width}
          height={height}
          sizes="(min-width: 1024px) 45vw, calc(100vw - 56px)"
          className="h-auto w-full"
        />
      </button>
      {open ? <MenuLightbox image={{ ...image, width, height }} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function PackageBlock({ item, ctaLabel, ctaHref }) {
  const selections = item.selections || [];
  const addOns = item.addOns || [];

  return (
    <article className="flex min-w-0 flex-col gap-5 border-t border-ink/10 pt-8 first:border-t-0 first:pt-0 lg:flex-row lg:items-start lg:gap-8">
      <div className="min-w-0 w-full lg:w-[45%] lg:shrink-0">
        <PackageMenuImage image={item.image} />
      </div>

      <div className="min-w-0 w-full lg:flex-1">
        <h3 className="font-serif text-[1.15rem] leading-[1.15] font-medium tracking-tight break-words text-ink uppercase lg:text-[1.38rem]">
          {item.name}
        </h3>
        {item.tagline ? (
          <p className="mt-2 text-[0.68rem] font-medium tracking-[0.18em] text-gold uppercase lg:text-[0.816rem]">
            {item.tagline}
          </p>
        ) : null}
        {item.description ? (
          <p className="mt-3 text-[0.9rem] leading-6 text-ink lg:text-[17.4px] lg:leading-[1.55]">
            {item.description}
          </p>
        ) : null}

        {selections.length > 0 ? (
          <ul className="mt-5 space-y-3">
            {selections.map((selection) => (
              <li key={selection.id || selection.name} className="min-w-0">
                <p className="font-serif text-[0.95rem] leading-[1.2] font-medium tracking-tight break-words text-ink uppercase lg:text-[1.05rem]">
                  {selection.name}
                  {selection.price ? (
                    <span className="mt-0.5 block font-sans text-[0.72rem] font-normal tracking-[0.08em] text-ink-soft uppercase lg:inline lg:mt-0 lg:ml-2">
                      {selection.price}
                    </span>
                  ) : null}
                </p>
                {selection.description ? (
                  <p className="mt-1 text-[0.88rem] leading-5 text-ink-soft lg:text-[16.2px] lg:leading-[1.45]">
                    {selection.description}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}

        {addOns.length > 0 ? (
          <div className="mt-5">
            <p className="text-[0.68rem] font-medium tracking-[0.26em] text-gold uppercase lg:text-[0.816rem]">
              Optional add-ons
            </p>
            <ul className="mt-2.5 space-y-3">
              {addOns.map((addOn) => (
                <li key={addOn.id || addOn.name} className="min-w-0">
                  <p className="font-serif text-[0.95rem] leading-[1.2] font-medium tracking-tight break-words text-ink uppercase lg:text-[1.05rem]">
                    {addOn.name}
                    {addOn.price ? (
                      <span className="mt-0.5 block font-sans text-[0.72rem] font-normal tracking-[0.08em] text-ink-soft uppercase lg:inline lg:mt-0 lg:ml-2">
                        {addOn.price}
                      </span>
                    ) : null}
                  </p>
                  {addOn.description ? (
                    <p className="mt-1 text-[0.88rem] leading-5 text-ink-soft lg:text-[16.2px] lg:leading-[1.45]">
                      {addOn.description}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {(item.minimumOrder || item.minimumPerSelection || (ctaLabel && ctaHref)) ? (
          <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            {(item.minimumOrder || item.minimumPerSelection) ? (
              <div className="min-w-0 space-y-0.5 text-[0.88rem] leading-6 text-ink-soft lg:text-[16.2px] lg:leading-[1.45]">
                {item.minimumOrder ? <p>{item.minimumOrder}</p> : null}
                {item.minimumPerSelection ? <p>{item.minimumPerSelection}</p> : null}
              </div>
            ) : null}
            {ctaLabel && ctaHref ? (
              <Button
                href={corporateLunchInquiryHref(ctaHref)}
                variant="goldOutline"
                className="w-full shrink-0 lg:w-auto lg:h-10 lg:min-h-10"
              >
                {ctaLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function CorporateLunches({ content }) {
  const packages = content?.packages || [];
  if (packages.length === 0) return null;

  return (
    <section className="bg-ivory">
      <Container className="menus-container pt-[4.5rem] lg:pt-24">
        {content.eyebrow ? (
          <h2 className="text-[0.68rem] font-medium tracking-[0.26em] text-gold uppercase lg:text-[0.816rem]">
            {content.eyebrow}
          </h2>
        ) : null}
        {content.copy ? (
          <p className="mt-3 max-w-[40rem] text-[0.9rem] leading-6 text-ink lg:text-[17.4px] lg:leading-[1.55]">
            {content.copy}
          </p>
        ) : null}

        <div className="mt-6 space-y-10 lg:space-y-12">
          {packages.map((item) => (
            <PackageBlock
              key={item.id || item.name}
              item={item}
              ctaLabel={content.ctaLabel}
              ctaHref={content.ctaHref}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
