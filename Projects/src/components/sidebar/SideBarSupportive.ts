import { request } from '@/Utils/request';

interface CategoryItem {
  id: number;
  parentCategoryId?: number;
  categoryName: string;
  slug: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ProductItem {
  id: number;
  name: string;
  brand?: string | null;
}

export interface CategoryWithSubcategories extends CategoryItem {
  children?: Array<CategoryItem & { products?: ProductItem[] }>;
}

interface ResponseFormat {
  status: string;
  message: string;
  data: CategoryWithSubcategories[];
}

interface RequestResponse {
  data: ResponseFormat;
}

export async function getMainCategories(): Promise<ResponseFormat | null> {
  try {
    const res = (await request('categories/main', 'GET')) as RequestResponse;
    console.log(res);
    return res.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}
