import snippetApi from "@/features/snippets/api/snippetsApi";
import ActionButtons from "@/features/snippets/components/actionButtons";

type PageProps = {
  params: Promise<{ id: string }>;
};

const AppartSnippetPage = async ({ params }: PageProps) => {
  const { id } = await params;

  const { data } = await snippetApi.getSnippetById(id);
  const { _id, title, content, type, tags, createdAt, updatedAt } = data;

  let codeOrLink;
  let contentEl;

  switch (type) {
    case "link":
      codeOrLink = "Link";
      contentEl = (
        <p style={{ padding: "6px" }}>
          <a href={content}>{content}</a>
        </p>
      );
      break;
    default:
      codeOrLink = "Code";
      contentEl = (
        <pre
          className="overflow-x-auto rounded-xl bg-gray-900 p-4 text-sm text-gray-100 m-1"
          style={{ padding: "6px" }}
        >
          {content}
        </pre>
      );
  }

  return (
    <section
      className="mx-auto max-w-4xl px-6 py-6"
      style={{ padding: "6px 6px" }}
    >
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div
          className="border-b border-gray-200 px-6 py-6"
          style={{ padding: "6px 6px" }}
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            {title}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Created: {createdAt} · Updated: {updatedAt}
          </p>
        </div>

        <div className="px-6 py-6" style={{ padding: "6px 6px" }}>
          <div className="mb-6">
            <h2 className="mb-2 text-lg font-semibold text-gray-900">Title</h2>
            <p className="text-gray-700">{title}</p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-semibold text-gray-900">
              {codeOrLink}
            </h2>
          </div>
        </div>
        {contentEl}
        <div
          className="flex flex-wrap justify-end gap-3 border-t border-gray-200 px-6 py-6"
          style={{ padding: "6px 6px" }}
        >
          {<ActionButtons id={_id} />}
        </div>
      </div>
    </section>
  );
};

export default AppartSnippetPage;
