import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';

export const metadata: Metadata = {
  title: 'Blog Fresh Fruit',
  description:
    'Mẹo chọn trái cây, công thức mùa vụ và câu chuyện nông sản địa phương.',
};

type Article = {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  imagePosition?: string;
};

type StandoutPost = {
  id: number;
  title: string;
  imageUrl: string;
  imagePosition?: string;
};

const categories = [
  'Tất cả',
  'Mẹo chọn mùa vụ',
  'Thực phẩm địa phương',
  'Công thức mùa vụ',
  'Vườn nhà & trang trại',
];

const heroImageUrl =
  'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1600';

const articles: Article[] = [
  {
    id: 1,
    title: 'Hành trình từ vườn dâu địa phương đến bàn ăn',
    excerpt:
      'Khám phá cách những người nông dân tâm huyết chăm sóc từng gốc dâu hữu cơ.',
    imageUrl:
      'https://images.pexels.com/photos/7457515/pexels-photo-7457515.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '50% 52%',
  },
  {
    id: 2,
    title: 'Salad trái cây mùa thu: Sự kết hợp hoàn mỹ',
    excerpt:
      'Công thức trộn gợi ý cầu kỳ đặc biệt sử dụng bưởi năm roi và hồng giòn đặc sản.',
    imageUrl:
      'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '50% 48%',
  },
  {
    id: 3,
    title: 'Lịch thu hoạch cam quýt tại các tỉnh miền Tây',
    excerpt:
      'Bản đồ thời gian cho các loại cam sành, quýt hồng để bạn lựa chọn.',
    imageUrl:
      'https://images.pexels.com/photos/327098/pexels-photo-327098.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '45% 42%',
  },
  {
    id: 4,
    title: 'Thức uống thanh lọc từ nông sản đúng mùa',
    excerpt:
      'Tại sao sử dụng trái cây đúng mùa lại giúp ly sinh tố của bạn giàu dưỡng chất.',
    imageUrl:
      'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '50% 50%',
  },
  {
    id: 5,
    title: 'Ghé thăm trang trại táo sạch tại vùng cao',
    excerpt:
      'Khám phá quy trình trồng táo không hóa chất và trải nghiệm hái quả trực tiếp.',
    imageUrl:
      'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '60% 42%',
  },
  {
    id: 6,
    title: 'Mẹo bảo quản trái cây mùa thu tươi lâu',
    excerpt:
      'Cách xếp lựu và nho trong tủ lạnh để giữ được độ mọng nước suốt cả tuần lễ.',
    imageUrl:
      'https://images.pexels.com/photos/11423584/pexels-photo-11423584.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imagePosition: '68% 52%',
  },
];

const standoutPosts: StandoutPost[] = [
  {
    id: 7,
    title: 'Cẩm nang chọn nho Ninh Thuận chuẩn vị',
    imageUrl:
      'https://images.pexels.com/photos/708777/pexels-photo-708777.jpeg?auto=compress&cs=tinysrgb&w=800',
    imagePosition: '35% 58%',
  },
  {
    id: 8,
    title: '5 loại nước ép mùa thu tăng sức đề kháng',
    imageUrl:
      'https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=800',
    imagePosition: '35% 55%',
  },
  {
    id: 9,
    title: 'Bí quyết làm bánh táo nướng kiểu truyền thống',
    imageUrl:
      'https://images.pexels.com/photos/1937740/pexels-photo-1937740.jpeg?auto=compress&cs=tinysrgb&w=800',
    imagePosition: '55% 45%',
  },
  {
    id: 10,
    title: 'Tại sao nên ủng hộ nông sản địa phương?',
    imageUrl:
      'https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg?auto=compress&cs=tinysrgb&w=800',
    imagePosition: '65% 55%',
  },
];

export default function BlogPage() {
  return (
    <SiteShell>
      <section className="group relative overflow-hidden border-b border-neutral-100 bg-gradient-to-br from-[#99601b] via-[#cb7b1d] to-[#f29d34] px-3 shadow-[0_20px_60px_rgba(140,83,15,0.18)] sm:px-6 lg:px-8">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-multiply transition duration-700 group-hover:scale-[1.03]"
          style={{
            backgroundImage: `url(${heroImageUrl})`,
            backgroundPosition: '60% 38%',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),transparent_40%),linear-gradient(90deg,rgba(88,48,8,0.68)_0%,rgba(88,48,8,0.44)_36%,rgba(88,48,8,0.08)_100%)]" />
        <div
          className="absolute -left-10 top-6 h-44 w-44 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 h-52 w-52 rounded-full bg-[#ffd08a]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex min-h-[290px] items-center md:min-h-[360px]">
          <div className="max-w-2xl px-6 py-10 sm:px-10 md:px-12 md:py-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-100/90">
              Featured article
            </p>
            <div className="mt-3 w-full text-[clamp(6rem,18vw,10rem)] font-semibold leading-[0.85] italic tracking-tight text-white/45 [text-shadow:0_8px_24px_rgba(0,0,0,0.08)]">
              Harvest
            </div>
            <h1 className="mt-1 max-w-xl text-[clamp(2.1rem,4vw,3.65rem)] font-semibold leading-[1.05] text-white">
              Khám Phá Hương Vị Mùa Thu: Táo &amp; Nho Địa Phương
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-amber-50/95 md:text-base">
              Tìm hiểu về những giống táo giòn ngọt và chùm nho mọng nước vừa
              cập bến vườn nho, cùng bộ sưu tập công thức món tráng miệng độc
              bản từ nông sản địa phương.
            </p>
            <a
              href="#blog-articles"
              className="mt-7 inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-[#537048] shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-[0_14px_30px_rgba(0,0,0,0.15)]"
            >
              Đọc ngay
            </a>
          </div>
        </div>
      </section>

      <div className="relative mx-auto max-w-[1440px] px-3 pb-16 pt-6 sm:px-6 lg:px-8">
        <section className="rounded-[24px] border border-neutral-200 bg-white/95 px-4 py-4 shadow-[0_12px_30px_rgba(15,23,42,0.04)] backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">
                Chuyên mục
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category, index) => (
                  <button
                    key={category}
                    className={
                      index === 0
                        ? 'rounded-full bg-[#9cc08f] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#8cb67e]'
                        : 'rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm text-neutral-600 transition hover:-translate-y-0.5 hover:border-[#9cc08f] hover:bg-white hover:text-[#658f5e] hover:shadow-sm'
                    }
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full lg:max-w-[320px]">
              <input
                type="search"
                placeholder="Tìm kiếm bài viết..."
                className="h-11 w-full rounded-full border border-neutral-200 bg-neutral-50 pl-4 pr-11 text-sm text-neutral-700 outline-none transition placeholder:text-neutral-400 focus:border-[#9cc08f] focus:bg-white"
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg text-neutral-400">
                ⌕
              </span>
            </div>
          </div>
        </section>

        <section
          id="blog-articles"
          className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group grid min-h-[132px] grid-cols-[126px_minmax(0,1fr)] overflow-hidden rounded-[22px] border border-neutral-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)]"
              >
                <div
                  className="relative overflow-hidden bg-neutral-100"
                  style={{
                    backgroundImage: `url(${article.imageUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: article.imagePosition ?? '50% 50%',
                  }}
                  aria-hidden="true"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-black/0 via-black/0 to-black/10" />
                </div>
                <div className="flex flex-col justify-between p-4">
                  <div>
                    <h2 className="line-clamp-2 text-[1.05rem] font-semibold leading-snug text-neutral-800">
                      {article.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-500">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${article.id}`}
                    className="mt-3 w-fit text-sm font-medium text-[#8eb986] transition hover:text-[#6d9d68] hover:underline"
                  >
                    Đọc thêm
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-4">
            <div className="rounded-[22px] border border-neutral-200 bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Bài viết nổi bật mùa này
              </h3>
              <div className="mt-4 space-y-2">
                {standoutPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.id}`}
                    className="flex items-center gap-3 rounded-2xl border border-neutral-100 bg-neutral-50 p-2 transition hover:-translate-y-0.5 hover:border-neutral-200 hover:bg-white hover:shadow-sm"
                  >
                    <div
                      className="h-10 w-10 flex-shrink-0 rounded-lg bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${post.imageUrl})`,
                        backgroundPosition: post.imagePosition ?? '50% 50%',
                      }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium leading-5 text-neutral-700">
                      {post.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[22px] border border-[#d9e7d5] bg-[linear-gradient(180deg,#eef6ea_0%,#e8f1e4_100%)] p-5 shadow-[0_12px_30px_rgba(116,143,104,0.08)]">
              <div className="mb-3 text-2xl">🍑</div>
              <h3 className="text-2xl font-semibold leading-tight text-neutral-800">
                Đăng ký nhận tin tức &amp; ưu đãi mùa vụ
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-500">
                Nhận ngay thông tin về các đợt thu hoạch mới và mã giảm giá độc
                quyền cho khách hàng thân thiết.
              </p>
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="mt-5 h-11 w-full rounded-xl border border-neutral-200 bg-white px-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#8fb88a]"
              />
              <button className="mt-3 h-11 w-full rounded-xl bg-[#8eb986] text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#7ca874] hover:shadow-md">
                Đăng ký ngay
              </button>
            </div>
          </aside>
        </section>
      </div>
    </SiteShell>
  );
}
