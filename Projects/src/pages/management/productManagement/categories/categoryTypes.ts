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
export interface CategoriesPayload {
  status?: string;
  page?: number;
  limit?: number;
  results?: number;
  data?: {
    categories?: CategoryItem[];
  };
}

interface WrappedCategoriesResponse {
  status?: number;
  message?: string;
  data?: CategoriesPayload;
}

export async function fetchCategoriesPayload(
  params: { page?: number; limit?: number } = {},
  signal?: AbortSignal,
): Promise<CategoriesPayload | undefined> {
  if (signal?.aborted) {
    throw new DOMException('Request aborted', 'AbortError');
  }

  const res: WrappedCategoriesResponse = await request(
    'categories/category-summary',
    'GET',
    {
      page: params.page ?? 1,
      limit: params.limit ?? 10,
    },
  );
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

export type CategoryFilterStatus = 'all' | 'active' | 'inactive';
export type CategoryFilterType = 'all' | 'main' | 'sub';
