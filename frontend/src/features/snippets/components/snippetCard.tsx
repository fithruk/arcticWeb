import { Snippet } from "../types/tipes";
import Tag from "./tag";

const SnippedCard = ({
  _id,
  title,
  content,
  tags,
  type,
  createdAt,
  updatedAt,
}: Snippet) => {
  return (
    <div
      className="w-[320px] rounded-xl border border-gray-200 bg-white py-10 px-10 shadow-sm flex flex-col"
      style={{ padding: "10px" }}
    >
      <div className="grow">
        <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">
          {title}
        </h5>
        <div className="flex flex-wrap">
          {tags.map((tag, ind) => (
            <Tag key={ind} tag={tag} />
          ))}
        </div>
        <p className="text-body mb-6 truncate">{content}</p>
      </div>

      <div className="flex justify-between">
        <a
          href={`/snippets/${_id}`}
          className="inline-flex items-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Read more
          <svg
            className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 12H5m14 0-4 4m4-4-4-4"
            />
          </svg>
        </a>
        <span
          className={"bg-blue-50 rounded-xl mr-3 mt-1"}
          style={{ padding: "3px" }}
        >
          {type}
        </span>
      </div>
    </div>
  );
};

export default SnippedCard;
