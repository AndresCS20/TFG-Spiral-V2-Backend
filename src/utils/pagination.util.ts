export interface PaginationParams {
  page: number;
  limit: number;
}

export function parsePagination(page?: string | number, limit?: string | number): PaginationParams {
  let currentPage = typeof page === 'string' ? parseInt(page, 10) : Number(page ?? 1);
  let pageSize = typeof limit === 'string' ? parseInt(limit, 10) : Number(limit ?? 10);

  if (isNaN(currentPage) || currentPage < 1) currentPage = 1;
  if (isNaN(pageSize) || pageSize < 1) pageSize = 10;
  if (pageSize > 100) pageSize = 100;

  return { page: currentPage, limit: pageSize };
}
