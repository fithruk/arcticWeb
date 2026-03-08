"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Tag from "./tag";

type SearchFiltersProps = {
  tags: string[];
};

type StateValues = {
  keyStr: string;
  tags: string[];
};

const SearchFilters = ({ tags }: SearchFiltersProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchState, setSearchState] = useState<StateValues>({
    keyStr: searchParams.get("keyStr") ?? "",
    tags: searchParams.get("tags")?.split(",").filter(Boolean) ?? [],
  });

  const updateUrl = (nextState: StateValues) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextState.keyStr.trim()) {
      params.set("keyStr", nextState.keyStr.trim());
    } else {
      params.delete("keyStr");
    }

    if (nextState.tags.length) {
      params.set("tags", nextState.tags.join(","));
    } else {
      params.delete("tags");
    }

    params.set("page", "1");

    router.replace(`${pathname}?${params.toString()}`);
  };

  const onClick = (tag: string) => {
    const nextState: StateValues = {
      ...searchState,
      tags: searchState.tags.includes(tag)
        ? searchState.tags.filter((item) => item !== tag)
        : [...searchState.tags, tag],
    };

    setSearchState(nextState);
    updateUrl(nextState);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    setSearchState((state) => ({
      ...state,
      keyStr: value,
    }));
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      updateUrl(searchState);
    }, 400);

    return () => clearTimeout(timeout);
  }, [searchState.keyStr]);

  return (
    <div style={{ padding: "6px" }}>
      <h4 className="text-3xl font-bold text-heading">Search filters</h4>
      <button
        className="text-white bg-blue-700 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        style={{ padding: "6px", borderRadius: "15px" }}
        type="button"
        onClick={() => router.push("/snippets/createSnippet")}
      >
        Create new snippet
      </button>
      <div>
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            value={searchState.keyStr}
            onChange={handleChange}
            className="mt-1.5 block w-full rounded-base border border-default-medium bg-neutral-secondary-medium text-sm text-heading shadow-xs placeholder:text-body focus:border-brand focus:ring-brand"
            style={{ padding: "2px" }}
          />
        </form>
      </div>

      <div className="mt-1.5 flex flex-wrap">
        {tags.map((tag) => {
          const isSelected = searchState.tags.includes(tag);

          return (
            <Tag
              key={tag}
              tag={tag}
              callback={onClick}
              color={isSelected ? "bg-blue-100" : "bg-green-100"}
            />
          );
        })}
      </div>
    </div>
  );
};

export default SearchFilters;
