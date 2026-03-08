import snippetApi from "@/features/snippets/api/snippetsApi";
import Pagination from "@/features/snippets/components/pagination";
import SearchFilters from "@/features/snippets/components/searchFilters";
import SnippedCard from "@/features/snippets/components/snippetCard";

type PageProps = {
  searchParams: Promise<{
    page?: string;
    keyStr?: string;
    tags?: string;
  }>;
};

const SnippetsPage = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const pageNum = Number(params.page ?? "1");
  const keyStr = params.keyStr ?? "";
  const tags = params.tags ? params.tags.split(",").filter(Boolean) : [];

  const { status, data } = await snippetApi.getAllSnippets(
    pageNum,
    undefined,
    keyStr,
    tags,
  );
  const { items, total, page, limit, totalPages } = data;

  const searchTags = [...new Set(...items.map((snippet) => [...snippet.tags]))];

  return (
    <>
      <div>
        <SearchFilters tags={searchTags} />
      </div>
      <div
        className="mx-auto flex max-w-6xl flex-wrap justify-center gap-5 p-5"
        style={{ padding: "10px" }}
      >
        {items.map((snippet) => (
          <SnippedCard key={snippet._id} {...snippet} />
        ))}
      </div>
      <Pagination totalPages={totalPages} page={page} />
    </>
  );
};

export default SnippetsPage;
