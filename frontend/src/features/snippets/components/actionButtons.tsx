"use client";

import { useRouter } from "next/navigation";
import snippetApi from "../api/snippetsApi";

type ButtonAction = "back" | "edit" | "delete";

type ActionButtonsTypes = {
  id: string;
};

const ActionButtons = ({ id }: ActionButtonsTypes) => {
  const router = useRouter();

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const action = event.currentTarget.dataset.action as
      | ButtonAction
      | undefined;

    switch (action) {
      case "back":
        router.push("/");
        break;
      case "edit":
        router.push(`/snippets/${id}/edit`);
        break;
      case "delete":
        const { status, data } = await snippetApi.deleteSnippetById(id);
        if (status === 200) {
          alert(`Snippet ${data.title} deleted`);
          router.push("/");
        }
        break;
      default:
        console.log("unknown action");
    }
  };

  return (
    <div className="flex gap-3">
      <button
        data-action="back"
        onClick={handleClick}
        className="rounded-xl border border-gray-300 px-5 py-5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        style={{ padding: "5px" }}
      >
        Back
      </button>
      <button
        data-action="edit"
        onClick={handleClick}
        className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-5 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
        style={{ padding: "5px" }}
      >
        Edit
      </button>
      <button
        data-action="delete"
        onClick={handleClick}
        className="rounded-xl bg-red-600 px-5 py-5 text-sm font-medium text-white transition hover:bg-red-700"
        style={{ padding: "5px" }}
      >
        Delete
      </button>
    </div>
  );
};

export default ActionButtons;
