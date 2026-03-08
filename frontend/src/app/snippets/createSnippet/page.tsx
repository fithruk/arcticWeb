"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import snippetApi from "@/features/snippets/api/snippetsApi";
import { SnippetType } from "@/features/snippets/types/tipes";

type FormValues = {
  title: string;
  content: string;
  tags: string;
  type: SnippetType;
};

type FormErrors = {
  title?: string;
  content?: string;
  tags?: string;
  type?: string;
  common?: string;
};

const CreateSnippet = () => {
  const router = useRouter();

  const [formValues, setFormValues] = useState<FormValues>({
    title: "",
    content: "",
    tags: "",
    type: "note",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const normalizedTags = useMemo(() => {
    return formValues.tags
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean);
  }, [formValues.tags]);

  const validateForm = () => {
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

    if (!formValues.type) {
      nextErrors.type = "Type is required";
    }

    return nextErrors;
  };

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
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
        type: formValues.type,
      };

      const { status, data } = await snippetApi.createNewSnippet(payload);

      if (status === 200 || status === 201) {
        router.push("/snippets");
        router.refresh();
        return;
      }

      setErrors({
        common: "Failed to create snippet",
      });
    } catch {
      setErrors({
        common: "Failed to create snippet. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-6" style={{ padding: "6px" }}>
      <div
        className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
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
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-blue-500"
              style={{ padding: "6px" }}
            />
            {errors.title ? (
              <p className="mt-2 text-sm text-red-600">{errors.title}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="type"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Type
            </label>
            <select
              id="type"
              name="type"
              value={formValues.type}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-blue-500"
              style={{ padding: "6px" }}
            >
              <option value="note">Note</option>
              <option value="link">Link</option>
              <option value="command">Command</option>
            </select>
            {errors.type ? (
              <p className="mt-2 text-sm text-red-600">{errors.type}</p>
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
              rows={10}
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-blue-500"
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
              className="w-full rounded-xl border border-gray-300 p-3 outline-none transition focus:border-blue-500"
              style={{ padding: "6px" }}
            />
            {errors.tags ? (
              <p className="mt-2 text-sm text-red-600">{errors.tags}</p>
            ) : null}
          </div>

          {errors.common ? (
            <div
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              style={{ padding: "6px" }}
            >
              {errors.common}
            </div>
          ) : null}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-xl border border-gray-300 p-3 text-sm font-medium text-gray-700"
              style={{ padding: "6px" }}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-blue-600 p-3 text-sm font-medium text-white disabled:opacity-70"
              style={{ padding: "6px" }}
            >
              {isSubmitting ? "Creating..." : "Create snippet"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CreateSnippet;
