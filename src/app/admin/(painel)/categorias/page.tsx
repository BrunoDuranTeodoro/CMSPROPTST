import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/admin-shell";
import { CategoriesManager } from "@/components/admin/categories-manager";
import { getAdminCategories } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Categorias" };

export default async function CategoriesPage() {
  const categories = await getAdminCategories();

  return (
    <>
      <AdminPageHeader
        eyebrow="Organização"
        title="Categorias"
        description="Agrupe os artigos por tema. As categorias aparecem no filtro da página inicial."
      />
      <CategoriesManager categories={categories} />
    </>
  );
}
