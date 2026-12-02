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

export interface CategoryWithSubcategories extends CategoryItem {
  subCategories?: CategoryItem[];
}

interface ResponseFormat {
  status: string;
  message: string;
  data: CategoryWithSubcategories[];
}

export async function getMainCategories(): Promise<ResponseFormat | null> {
  try {
    const res = (await request('categories/main', 'GET')) as ResponseFormat;
    console.log(res);
    return res.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}
