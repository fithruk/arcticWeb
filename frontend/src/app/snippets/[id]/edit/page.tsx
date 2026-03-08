import snippetApi from "@/features/snippets/api/snippetsApi";
import EditSnippetForm from "@/features/snippets/components/editSnippetForm";

type PageProps = {
  params: Promise<{ id: string }>;
};

const EditSnippetPage = async ({ params }: PageProps) => {
  const id = (await params).id;
  const { data } = await snippetApi.getSnippetById(id);

  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Edit snippet</h1>
        <p className="mt-2 text-sm text-gray-500">
          Update title, content and tags
        </p>
      </div>

      <EditSnippetForm snippet={data} />
    </section>
  );
};

export default EditSnippetPage;
