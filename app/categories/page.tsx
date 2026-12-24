"use client";

import { useEffect, useMemo, useState } from "react";
import {
  type AudioExample,
  CATEGORY_METADATA,
  type CategoryId,
  ImageExample,
  TextExample,
} from "../data";
import FloorPageLayout from "../components/FloorPageLayout";
import FloorButton from "../components/FloorButton";
import Link from "next/link";
import { categoryTypeLabel, curatedImageSrc, curatedListName, listAvailableCuratedCategoryIds, isAudioExample, isDailyCategoryId } from "./registry";
import { useCommunityCategories } from "./useCommunityCategories";

const TYPE_FILTERS = ["All", "Audio", "Image", "Text"] as const;

const TYPE_BADGE = {
  Audio: "bg-[#ff6b35] text-black",
  Community: "bg-white text-black",
  Image: "bg-[#00d4ff] text-black",
  Text: "bg-yellow-300 text-black",
};

/** What the browse view needs from either a curated category or a daily set. */
type BrowsableCategory = {
  name: string;
  folder: string;
  examples: Array<ImageExample | TextExample | AudioExample>;
  daily: boolean;
};

export default function CategoriesPage() {
  const [containerRef, setContainerRef] = useState<HTMLDivElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    CategoryId | undefined
  >(undefined);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] =
    useState<(typeof TYPE_FILTERS)[number]>("All");

  // The hook fetches today's Daily Music sets into the shared store; only
  // those are listed here, not community categories (they have their own page).
  const { categories: stored } = useCommunityCategories();
  const browsable = useMemo(() => {
    const daily = Object.values(stored)
      .filter((category) => isDailyCategoryId(category.id))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((category): [CategoryId, BrowsableCategory] => [
        category.id,
        {
          daily: true,
          examples: category.examples.filter(isAudioExample),
          folder: "",
          name: category.name,
        },
      ]);
    const curated = listAvailableCuratedCategoryIds().map(
      (id): [CategoryId, BrowsableCategory] => [
        id,
        {
          daily: false,
          examples: CATEGORY_METADATA[id].examples,
          folder: CATEGORY_METADATA[id].folder,
          name: curatedListName(id),
        },
      ]
    );
    return new Map<CategoryId, BrowsableCategory>([...daily, ...curated]);
  }, [stored]);

  // Filter categories based on search query
  const typeOrder = { Audio: 0, Image: 1, Text: 2, Community: 3 };
  const filteredCategories = [...browsable.keys()]
    .filter((id) => typeFilter === "All" || categoryTypeLabel(id, stored) === typeFilter)
    .filter((id) => browsable.get(id)!.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => typeOrder[categoryTypeLabel(a, stored)] - typeOrder[categoryTypeLabel(b, stored)] ||
      browsable.get(a)!.name.localeCompare(browsable.get(b)!.name));

  useEffect(() => {
    if (selectedCategory && containerRef) {
      containerRef.scrollTop = 0;
    }
  }, [selectedCategory, containerRef]);

  const selected = selectedCategory ? browsable.get(selectedCategory) : undefined;

  if (selected) {
    const categoryData = selected;
    const examples = categoryData.examples;

    return (
      <FloorPageLayout>
        <div className="h-full w-full overflow-hidden p-8 md:p-20 flex flex-col gap-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-row items-center justify-between mb-4">
            <h2
              className="text-4xl font-bold glow-text"
              style={{ color: "#00d4ff" }}
            >
              {selected.name}
            </h2>
            <FloorButton
              variant="rectangular"
              className="font-semibold"
              onClick={() => setSelectedCategory(undefined)}
            >
              Back to Categories
            </FloorButton>
          </div>

          {/* Category Info */}
          <div className="bg-gray-900/50 p-4 rounded-lg border-2 border-[#00d4ff] mb-6">
            <p className="text-white">
              <span className="font-semibold" style={{ color: "#00d4ff" }}>
                Total Examples:
              </span>{" "}
              {examples.length}
              {selected.name === "Jakarta Districts" && (
                <span> · <a className="underline" href="/credits/jakarta-districts/CREDITS.txt">Map credits and source</a></span>
              )}
              {selected.name === "Name That Gen Z Star!" && (
                <span> · <a className="underline" href="/credits/name-that-gen-z-star/photo-credits.csv" download>Photo credits and licenses</a></span>
              )}
              {(selectedCategory === "Tebak Idol K-Pop Cowo" || selectedCategory === "Tebak Idol K-Pop Cewe") && (
                <span> · <a className="underline" href={selectedCategory === "Tebak Idol K-Pop Cowo" ? "/credits/tebak-idol-k-pop-cowo/CREDITS.txt" : "/credits/tebak-idol-k-pop-cewe/CREDITS.txt"}>Photo credits and licenses</a></span>
              )}
              {selected.daily && (
                <span className="text-white/60">
                  {" "}
                  · today&apos;s set, changes every night at 00:00 WIB
                </span>
              )}
            </p>
          </div>

          {/* Examples Grid */}
          <div
            ref={setContainerRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[70vh] overflow-y-auto"
          >
            {examples.map((item, index) => {
              const isTextExample = "text" in item;
              const isImageExample = "image" in item;

              return (
                <div
                  key={index}
                  className="bg-gray-900/50 p-6 rounded-lg border-2 border-[#00d4ff] flex flex-col gap-4"
                >
                  {isTextExample ? (
                    <div className="flex flex-col gap-3">
                      <div className="bg-gray-800 p-4 rounded-md min-h-[100px] flex items-center justify-center">
                        <p className="text-3xl font-bold text-white text-center">
                          {item.text}
                        </p>
                      </div>
                      <div className="flex flex-col items-center w-full text-center gap-2">
                        <p className="w-full font-white font-bold text-2xl">
                          {item.name}
                        </p>
                        {/* {item.alternatives && item.alternatives.length > 0 && (
                            <p className="text-sm text-white/60">
                                <span
                                className="font-semibold"
                                style={{ color: "#ff6b35" }}
                                >
                                Alternatives:
                                </span>{" "}
                                {item.alternatives.join(", ")}
                            </p>
                            )} */}
                      </div>
                    </div>
                  ) : isImageExample ? (
                    <div className="flex flex-col gap-3">
                      <div className="bg-gray-800 rounded-md overflow-hidden flex items-center justify-center min-h-[200px]">
                        {/* Browsing a category renders every example at
                            once, so without lazy loading the browser fetches
                            all ~50 images up front to fill a 200px box. */}
                        <img
                          src={curatedImageSrc(categoryData.folder, item.image)}
                          alt={item.name}
                          className="max-w-full max-h-[200px] object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <p className="w-full font-white font-bold text-2xl text-center">
                          {item.name}
                        </p>
                        {/* {item.alternatives && item.alternatives.length > 0 && (
                          <p className="text-sm text-white/60">
                            <span
                              className="font-semibold"
                              style={{ color: "#ff6b35" }}
                            >
                              Alternatives:
                            </span>{" "}
                            {item.alternatives.join(", ")}
                          </p>
                        )} */}
                      </div>
                    </div>
                  ) : "audio" in item ? (
                    <div className="flex flex-col gap-3">
                      <div className="bg-gray-800 rounded-md overflow-hidden flex items-center justify-center min-h-[200px]">
                        {item.audio.artworkUrl && (
                          <img
                            src={item.audio.artworkUrl}
                            alt={item.name}
                            className="max-w-full max-h-[200px] object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                      </div>
                      <div className="flex flex-col gap-1 text-center">
                        <p className="w-full font-white font-bold text-2xl">
                          {item.name}
                        </p>
                        <p className="text-white/60">{item.artist}</p>
                      </div>
                      {/* preload="none": a 50-song category shouldn't
                          download 25 MB just to be browsed. */}
                      <audio
                        controls
                        preload="none"
                        onPlay={(event) => {
                          const current = event.currentTarget;
                          containerRef?.querySelectorAll("audio").forEach((audio) => {
                            if (audio !== current) audio.pause();
                          });
                        }}
                        src={item.audio.previewUrl}
                        className="w-full"
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </FloorPageLayout>
    );
  }

  return (
    <FloorPageLayout>
      <div className="h-full w-full overflow-hidden p-8 md:p-20 flex flex-col gap-6 max-w-7xl mx-auto">
        {/* Header */}
        <h1
          className="text-4xl font-bold mb-4 glow-text"
          style={{ color: "#00d4ff" }}
        >
          Categories
        </h1>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900 text-white p-3 rounded-md border-2 border-[#00d4ff] focus:outline-none focus:ring-2 focus:ring-[#00d4ff] focus:ring-offset-2 focus:ring-offset-black"
            style={{ boxShadow: "0 0 10px rgba(0, 212, 255, 0.3)" }}
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {TYPE_FILTERS.map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={typeFilter === type}
              onClick={() => setTypeFilter(type)}
              className={`cursor-pointer rounded-md border border-white/30 px-3 py-1.5 font-semibold ${
                typeFilter === type
                  ? "bg-[#00d4ff] text-black"
                  : "text-white/80 hover:bg-white/10"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[70vh] overflow-y-auto">
          {filteredCategories.length === 0 ? (
            <div className="col-span-full text-center text-white/60 py-8">
              No categories found
            </div>
          ) : (
            filteredCategories.map((category) => {
              const categoryData = browsable.get(category)!;
              const type = categoryTypeLabel(category, stored);
              return (
                <FloorButton
                  key={category}
                  variant="rectangular"
                  className="font-semibold text-base flex flex-col items-center justify-center gap-2 p-8"
                  onClick={() => {
                    setSelectedCategory(category);

                    containerRef?.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                >
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-bold ${TYPE_BADGE[type]}`}
                  >
                    {type}
                  </span>
                  <span className="text-center">{categoryData.name}</span>
                  <span
                    className="text-xs font-normal"
                    style={{ color: "#00d4ff" }}
                  >
                    {categoryData.daily
                      ? `${categoryData.examples.length} songs · today`
                      : `${categoryData.examples.length} examples`}
                  </span>
                </FloorButton>
              );
            })
          )}
        </div>

        {/* Back Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 border-t-2 border-[#00d4ff]/30">
          <FloorButton
            variant="rectangular"
            className="font-semibold"
            onClick={() => (window.location.href = "/presenter")}
          >
            Back to Presenter
          </FloorButton>
          <Link href="/about" prefetch={false}>
            <FloorButton variant="rectangular" className="font-semibold">
              About This Game
            </FloorButton>
          </Link>
          <Link href="/categories/contribute" prefetch={false}>
            <FloorButton variant="rectangular" className="font-semibold">
              How to Add More Categories
            </FloorButton>
          </Link>
          <Link href="/community" prefetch={false}>
            <FloorButton variant="rectangular" className="font-semibold">
              Community Categories
            </FloorButton>
          </Link>
        </div>
      </div>
    </FloorPageLayout>
  );
}
