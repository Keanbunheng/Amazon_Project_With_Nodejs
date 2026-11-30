/**
 * Category data model aligned with backend:
 * - app/models/categoriesModel.js (PostgreSQL via Drizzle ORM)
 * - app/models/relations.js (categoriesRelations: parent/children/products)
 * - app/controllers/categoriesController.js
 */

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

export type CategoryFilterStatus = 'all' | 'active' | 'inactive';
export type CategoryFilterType = 'all' | 'main' | 'sub';
