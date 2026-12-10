export type PostStatus = "draft" | "published";

export type Category = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
};

export type CategoryRef = Pick<Category, "id" | "name" | "slug">;

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string | null;
  category_id: string | null;
  author_id: string | null;
  author_name: string;
  status: PostStatus;
  created_at: string;
  updated_at: string;
  published_at: string | null;
  category: CategoryRef | null;
};

/** Campos usados em cards e listagens (sem o conteúdo completo). */
export type PostSummary = Pick<
  Post,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "cover_image_url"
  | "author_name"
  | "published_at"
  | "created_at"
  | "category"
> & { reading_time: number };

export type ActionResult<T = undefined> =
  | ({ ok: true; message?: string } & (T extends undefined ? object : { data: T }))
  | { ok: false; message: string; fieldErrors?: Record<string, string> };
