/**
 * Category data model aligned with backend:
 * - app/models/categoriesModel.js (PostgreSQL via Drizzle ORM)
 * - app/models/relations.js (categoriesRelations: parent/children/products)
 * - app/controllers/categoriesController.js
 */

import { request } from '@/Utils/request';

export interface CategoryItem {
  id: number;
  parentCategoryId: number | null;
  categoryName: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  // Extended relational fields for rich UI & table presentation
  parentName?: string | null;
  productCount?: number;
  subcategoriesCount?: number;
  children?: CategoryItem[];
}

export interface CategoryFormData {
  categoryName: string;
  slug?: string;
  parentCategoryId: number | null;
  description?: string;
  isActive: boolean;
}

// export interface CategoriesPayload {
//   status?: string;
//   // page?: number;
//   // limit?: number;
//   message: string;
//   results?: number;
//   data?: {
//     categories?: CategoryItem[];
//   };
// }

interface CategoriesResponse {
  status?: string;
  message?: string;
  results?: number;
  data?: CategoryItem[];
}

interface RequestResponse {
  status?: number;
  message?: string;
  data?: CategoriesResponse;
}

export interface DashboardStats {
  totalCategories: number;
  activeCategories: number;
  mainCategories: number;
  subCategories: number;
}

export const EMPTY_DASHBOARD_STATS: DashboardStats = {
  totalCategories: 0,
  activeCategories: 0,
  mainCategories: 0,
  subCategories: 0,
};

interface DashboardResponse {
  status?: string;
  message?: string;
  data?: DashboardStats;
}

export async function fetchCategoriesDashboard(
  signal?: AbortSignal,
): Promise<DashboardStats> {
  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }
  const res = (await request(
    'categories/stats',
    'GET',
    {},
    signal,
  )) as { status?: number; message?: string; data?: DashboardResponse };

  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }

  if (typeof res?.status === 'number' && res.status >= 400) {
    throw new Error(
      res.message || `Failed to fetch categories (${res.status})`,
    );
  }

  return res.data?.data ?? EMPTY_DASHBOARD_STATS;
}

export async function fetchCategoriesPayload(
  params: { page?: number; limit?: number } = {},
  signal?: AbortSignal,
): Promise<CategoriesResponse | undefined> {
  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }

  const res = (await request(
    'categories/category-summary',
    'GET',
    params,
    signal,
  )) as RequestResponse;
  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }

  if (typeof res?.status === 'number' && res.status >= 400) {
    throw new Error(
      res.message || `Failed to fetch categories (${res.status})`,
    );
  }
  return res.data;
}

export async function fetchMainCategoriesPayload(
  signal?: AbortSignal,
): Promise<CategoryItem[]> {
  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }

  const res = (await request(
    'categories/main',
    'GET',
    {},
    signal,
  )) as RequestResponse;

  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }

  if (typeof res?.status === 'number' && res.status >= 400) {
    throw new Error(
      res.message || `Failed to load main categories (${res.status})`,
    );
  }

  return res.data?.data ?? [];
}

export type CategoryFilterStatus = 'all' | 'active' | 'inactive';
export type CategoryFilterType = 'all' | 1 | 0;
