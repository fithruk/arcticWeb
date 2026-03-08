"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import snippetApi from "../api/snippetsApi";
import { Snippet } from "../types/tipes";

type EditSnippetFormProps = {
  snippet: Snippet;
};

type FormValues = {
  title: string;
  content: string;
  tags: string;
};

type FormErrors = {
  title?: string;
  content?: string;
  tags?: string;
  common?: string;
};

const EditSnippetForm = ({ snippet }: EditSnippetFormProps) => {
  const router = useRouter();

  const [formValues, setFormValues] = useState<FormValues>({
    title: snippet.title ?? "",
    content: snippet.content ?? "",
    tags: snippet.tags?.join(", ") ?? "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const normalizedTags = useMemo(() => {
    return formValues.tags
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean);
  }, [formValues.tags]);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formValues.title.trim()) {
      nextErrors.title = "Title is required";
    } else if (formValues.title.trim().length < 3) {
      nextErrors.title = "Title must be at least 3 characters";
    }

    if (!formValues.content.trim()) {
      nextErrors.content = "Content is required";
    } else if (formValues.content.trim().length < 10) {
      nextErrors.content = "Content must be at least 10 characters";
    }

    if (normalizedTags.length === 0) {
      nextErrors.tags = "Add at least one tag";
    }

    return nextErrors;
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
      common: undefined,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const payload = {
        title: formValues.title.trim(),
        content: formValues.content.trim(),
        tags: normalizedTags,
      };

      const { status } = await snippetApi.updateSnippetById(
        snippet._id,
        payload,
      );

      if (status === 200 || status === 204) {
        router.push(`/snippets/${snippet._id}`);
        router.refresh();
        return;
      }

      setErrors({
        common: "Failed to update snippet",
      });
    } catch (error) {
      setErrors({
        common: "Failed to update snippet. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      style={{ padding: "6px" }}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="title"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formValues.title}
            onChange={handleChange}
            placeholder="Enter snippet title"
            className="w-full rounded-xl border border-gray-300 p-6 outline-none transition focus:border-blue-500"
            style={{ padding: "6px" }}
          />
          {errors.title ? (
            <p className="mt-2 text-sm text-red-600">{errors.title}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="content"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Content
          </label>
          <textarea
            id="content"
            name="content"
            value={formValues.content}
            onChange={handleChange}
            placeholder="Enter snippet content"
            rows={10}
            className="w-full rounded-xl border border-gray-300 p-6 outline-none transition focus:border-blue-500"
            style={{ padding: "6px" }}
          />
          {errors.content ? (
            <p className="mt-2 text-sm text-red-600">{errors.content}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="tags"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Tags
          </label>
          <input
            id="tags"
            name="tags"
            type="text"
            value={formValues.tags}
            onChange={handleChange}
            placeholder="react, typescript, api"
            className="w-full rounded-xl border border-gray-300 px-4 p-6 outline-none transition focus:border-blue-500"
            style={{ padding: "6px" }}
          />
          <p className="mt-2 text-xs text-gray-500">
            Separate tags with commas
          </p>
          {errors.tags ? (
            <p className="mt-2 text-sm text-red-600">{errors.tags}</p>
          ) : null}
        </div>

        {normalizedTags.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {normalizedTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-50 p-6 text-sm text-blue-700"
                style={{ padding: "6px" }}
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        {errors.common ? (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errors.common}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3 p-2" style={{ padding: "6px" }}>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-xl border border-gray-300 p-4 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            style={{ padding: "4px" }}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-xl bg-blue-600 p-4 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            style={{ padding: "4px" }}
          >
            {isSubmitting ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditSnippetForm;
