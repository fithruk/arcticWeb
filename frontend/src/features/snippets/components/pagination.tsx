"useClient";

import Link from "next/link";

type PaginationProps = {
  totalPages: number;
  page: number;
};

const Pagination = ({ page, totalPages }: PaginationProps) => {
  const pages = Array.from({ length: totalPages }, (_, ind) => ind + 1);

  return (
    <div className="flex justify-center">
      <nav aria-label="Pagination" className="m-auto">
        <ul className="flex -space-x-px text-sm">
          <li>
            <Link
              href={page > 1 ? `/snippets?page=${page - 1}` : "#"}
              className="flex h-9 items-center justify-center rounded-s-base border border-default-medium bg-neutral-secondary-medium px-3 text-sm font-medium text-body hover:bg-neutral-tertiary-medium hover:text-heading"
            >
              {"<"}
            </Link>
          </li>

          {pages.map((item) => (
            <li key={item}>
              <Link
                href={`/snippets?page=${item}`}
                className={`flex h-9 w-9 items-center justify-center border border-default-medium text-sm font-medium focus:outline-none`}
              >
                {item}
              </Link>
            </li>
          ))}

          <li>
            <Link
              href={page < totalPages ? `/snippets?page=${page + 1}` : "#"}
              className="flex h-9 items-center justify-center rounded-e-base border border-default-medium bg-neutral-secondary-medium px-3 text-sm font-medium text-body hover:bg-neutral-tertiary-medium hover:text-heading"
            >
              {">"}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Pagination;
