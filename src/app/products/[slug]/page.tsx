type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;

  return (
    <main className="p-6">
      <div className="rounded-2xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">Product detail</h1>
        <p className="mt-2 text-sm text-gray-500">Slug: {slug}</p>
      </div>
    </main>
  );
}