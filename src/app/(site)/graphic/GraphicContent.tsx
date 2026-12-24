"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, DownloadSimple, Sparkle, X } from "@phosphor-icons/react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { featuredSection, graphicPdf, graphicSections, type GraphicItem } from "@/data/graphic";
import { useLocale } from "@/contexts/LocaleContext";
import { cn } from "@/lib/cn";

/** Tepada tanlanganlar, keyin turlari bo'yicha to'liq ro'yxat. */
const pageSections = [featuredSection, ...graphicSections];

/**
 * Grafik dizayn galereyasi.
 *
 * Har bo'lim — bitta turdagi ish (SMM, afisha, bosma…). Ustunlar CSS
 * `columns` bilan: rasm nisbatlari har xil (9:16, 4:5, 16:9), qatorli
 * grid ularni bir balandlikka kesib qo'yardi, ish esa to'liq ko'rinishi
 * kerak.
 *
 * Rasm bosilganda butun ekranda ochiladi; o'q tugmalari va klaviatura
 * bilan butun sahifa bo'ylab ketma-ket ko'rish mumkin.
 */
export function GraphicContent() {
  const { t } = useLocale();

  // Lightbox uchun barcha rasmlar bitta ro'yxatda, sahifadagi tartibda.
  const all = useMemo(
    () => graphicSections.flatMap((s) => s.items ?? []),
    [],
  );
  const [open, setOpen] = useState<number | null>(null);

  const count = all.length + graphicSections.reduce((n, s) => n + (s.videos?.length ?? 0), 0);

  return (
    <main>
      <PageHeader
        eyebrow={`${count} ${t("graphic.countLabel")}`}
        title={t("graphic.pageTitle")}
        subtitle={t("graphic.pageSubtitle")}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={graphicPdf} download className="btn-accent focus-visible:focus-ring">
            <DownloadSimple size={17} weight="bold" />
            {t("graphic.downloadPdf")}
          </a>
          <Link
            href="/contact"
            className="card inline-flex items-center rounded-full px-5 py-3 text-[14px] font-medium text-foreground transition-colors hover:bg-surface-2 focus-visible:focus-ring"
          >
            {t("nav.contact")}
          </Link>
        </div>

        {/* Bo'limlarga tez o'tish */}
        <nav aria-label={t("graphic.pageTitle")} className="mt-8 flex flex-wrap gap-2">
          {pageSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="card-label transition-colors hover:text-foreground focus-visible:focus-ring"
            >
              {t(`graphic.sections.${s.id}.title`)}
            </a>
          ))}
        </nav>
      </PageHeader>

      <Container className="pb-20">
        <div className="grid gap-16">
          {pageSections.map((section, si) => (
            <Reveal as="section" key={section.id} className="scroll-mt-24">
              <div id={section.id} className="scroll-mt-24" />
              <div className="flex flex-col gap-3 border-t border-line pt-6 md:flex-row md:items-start md:justify-between md:gap-10">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[12px] tabular-nums text-muted">
                      {String(si + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-5 bg-line" aria-hidden />
                    <span className="text-[13px] text-muted">
                      {t(`graphic.sections.${section.id}.client`)}
                    </span>
                  </div>
                  <h2 className="mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-foreground">
                    {t(`graphic.sections.${section.id}.title`)}
                  </h2>
                  <p className="mt-3 text-[15px] leading-7 text-foreground/75">
                    {t(`graphic.sections.${section.id}.desc`)}
                  </p>
                </div>
                {section.ai ? (
                  <p className="card-label shrink-0 self-start">
                    <Sparkle size={12} weight="fill" className="text-accent" />
                    {t("graphic.aiNote")}
                  </p>
                ) : null}
              </div>

              {section.items ? (
                <div
                  className={cn(
                    "mt-6 gap-3 [column-fill:_balance] *:mb-3",
                    section.columns === 2 && "columns-1 sm:columns-2",
                    section.columns === 3 && "columns-2 lg:columns-3",
                    section.columns === 4 && "columns-2 md:columns-3 lg:columns-4",
                    section.columns === 6 && "columns-2 sm:columns-3 lg:columns-6",
                  )}
                >
                  {section.items.map((item) => (
                    <Tile
                      key={item.src}
                      item={item}
                      columns={section.columns}
                      onOpen={() => setOpen(all.indexOf(item))}
                    />
                  ))}
                </div>
              ) : null}

              {section.videos ? (
                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  {section.videos.map((v) => (
                    <figure key={v.src} className="card overflow-hidden">
                      <video
                        src={v.src}
                        poster={v.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full bg-black object-cover"
                      />
                      <figcaption className="px-4 py-3 text-[13px] text-muted">{v.name}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>

        <Reveal className="card mt-20 flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-foreground">
              {t("graphic.ctaTitle")}
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-7 text-foreground/75">
              {t("graphic.ctaText")}
            </p>
          </div>
          <a href={graphicPdf} download className="btn-accent shrink-0 focus-visible:focus-ring">
            <DownloadSimple size={17} weight="bold" />
            {t("graphic.downloadPdf")}
          </a>
        </Reveal>
      </Container>

      {open !== null ? (
        <Lightbox items={all} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      ) : null}
    </main>
  );
}

function Tile({
  item,
  columns,
  onOpen,
}: {
  item: GraphicItem;
  columns: 2 | 3 | 4 | 6;
  onOpen: () => void;
}) {
  const sizes =
    columns === 2
      ? "(max-width: 640px) 100vw, 560px"
      : columns === 3
        ? "(max-width: 1024px) 50vw, 370px"
        : columns === 4
          ? "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 280px"
          : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 190px";
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-surface-2 text-left focus-visible:focus-ring"
    >
      <Image
        src={item.src}
        alt={item.name}
        width={item.w}
        height={item.h}
        sizes={sizes}
        className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 text-[12px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        {item.name}
      </span>
    </button>
  );
}

function Lightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: GraphicItem[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const go = useCallback(
    (d: number) => onChange((index + d + items.length) % items.length),
    [index, items.length, onChange],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  const item = items[index];
  const btn =
    "grid size-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 focus-visible:focus-ring";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-10"
      onClick={onClose}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt={item.name}
        className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Previous" className={btn} onClick={() => go(-1)}>
          <ArrowLeft size={18} weight="bold" />
        </button>
        <span className="min-w-28 text-center font-mono text-[12px] text-white/70 tabular-nums">
          {index + 1} / {items.length} · {item.name}
        </span>
        <button type="button" aria-label="Next" className={btn} onClick={() => go(1)}>
          <ArrowRight size={18} weight="bold" />
        </button>
      </div>
      <button type="button" aria-label="Close" className={cn(btn, "absolute right-4 top-4")} onClick={onClose}>
        <X size={18} weight="bold" />
      </button>
    </div>
  );
}
