import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';
import { getBlogArticleById, getRelatedArticles, blogArticles } from '@/data/blogArticles';

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateStaticParams() {
  return blogArticles.map((article) => ({
    id: article.id.toString(),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const article = getBlogArticleById(parseInt(id, 10));

  if (!article) {
    return {
      title: 'Bài viết không tìm thấy',
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const articleId = parseInt(id, 10);
  const article = getBlogArticleById(articleId);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(articleId);

  return (
    <SiteShell>
      <article className="mx-auto max-w-[900px] px-3 py-6 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-8 overflow-hidden rounded-[24px] border border-neutral-200">
          <div
            className="h-[300px] bg-cover bg-center sm:h-[400px] md:h-[500px]"
            style={{
              backgroundImage: `url(${article.imageUrl})`,
              backgroundPosition: article.imagePosition ?? '50% 50%',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Article Header */}
        <div className="mb-6 space-y-4 border-b border-neutral-200 pb-6">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#9cc08f] px-3 py-1 text-xs font-semibold text-white">
              {article.category}
            </span>
            <time className="text-sm text-neutral-500">
              {new Date(article.date).toLocaleDateString('vi-VN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>

          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-neutral-900">
            {article.title}
          </h1>

          <p className="text-lg text-neutral-600">{article.excerpt}</p>

          <div className="flex items-center gap-4 pt-2">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#9cc08f] to-[#7ca874]" />
            <div>
              <p className="font-medium text-neutral-800">Tác giả: {article.author}</p>
              <p className="text-sm text-neutral-500">Nhà viết chuyên về nông sản</p>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div
          className="prose prose-lg max-w-none space-y-6 py-6 text-neutral-700 prose-headings:font-bold prose-headings:text-neutral-900 prose-headings:mt-8 prose-headings:mb-4 prose-h2:text-2xl prose-h3:text-xl prose-p:leading-7 prose-ul:space-y-2 prose-li:leading-7 prose-li:ml-4 prose-li:text-neutral-700"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-12 border-t border-neutral-200 pt-12">
            <h2 className="mb-6 text-2xl font-bold text-neutral-900">Bài viết liên quan</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  href={`/blog/${relatedArticle.id}`}
                  className="group overflow-hidden rounded-[20px] border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-neutral-300 hover:shadow-md"
                >
                  <div
                    className="h-[200px] bg-cover bg-center transition group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${relatedArticle.imageUrl})`,
                      backgroundPosition: relatedArticle.imagePosition ?? '50% 50%',
                    }}
                    aria-hidden="true"
                  />
                  <div className="p-4">
                    <h3 className="line-clamp-2 font-semibold text-neutral-800 group-hover:text-[#8eb986]">
                      {relatedArticle.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-neutral-500">{relatedArticle.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back Link */}
        <div className="mt-12 border-t border-neutral-200 pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-[#f0f7ed] px-6 py-3 font-medium text-[#658f5e] transition hover:-translate-y-0.5 hover:bg-[#e8f1e4] hover:shadow-sm"
          >
            ← Quay lại trang cẩm nang
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}
