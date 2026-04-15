import Image from 'next/image';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';

type Article = {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  imageClassName?: string;
};

type StandoutPost = {
  id: number;
  title: string;
  image: string;
  imageClassName?: string;
};

const categories = ['Tất cả', 'Mẹo chọn mùa vụ', 'Thực phẩm địa phương', 'Công thức mùa vụ', 'Vườn nhà & trang trại'];

const articles: Article[] = [
  {
    id: 1,
    title: 'Hành trình từ vườn dâu địa phương đến bàn ăn',
    excerpt: 'Khám phá cách những người nông dân tâm huyết chăm sóc từng gốc dâu hữu cơ.',
    image: '/images/OiLe.png',
    imageClassName: 'object-[20%_50%]',
  },
  {
    id: 2,
    title: 'Salad trái cây mùa thu: Sự kết hợp hoàn mỹ',
    excerpt: 'Công thức trộn gợi ý cầu kỳ đặc biệt sử dụng bưởi năm roi và hồng giòn đặc sản.',
    image: '/images/Chuoi.png',
    imageClassName: 'object-center',
  },
  {
    id: 3,
    title: 'Lịch thu hoạch cam quýt tại các tỉnh miền Tây',
    excerpt: 'Bản đồ thời gian cho các loại cam sành, quýt hồng để bạn lựa chọn.',
    image: '/images/TaoMy.png',
    imageClassName: 'object-[45%_35%]',
  },
  {
    id: 4,
    title: 'Thức uống thanh lọc từ nông sản đúng mùa',
    excerpt: 'Tại sao sử dụng trái cây đúng mùa lại giúp ly sinh tố của bạn giàu dưỡng chất.',
    image: '/images/Bo.png',
    imageClassName: 'object-[40%_55%]',
  },
  {
    id: 5,
    title: 'Ghé thăm trang trại táo sạch tại vùng cao',
    excerpt: 'Khám phá quy trình trồng táo không hóa chất và trải nghiệm hái quả trực tiếp.',
    image: '/images/TaoMy.png',
    imageClassName: 'object-[60%_40%]',
  },
  {
    id: 6,
    title: 'Mẹo bảo quản trái cây mùa thu tươi lâu',
    excerpt: 'Cách xếp lựu và nho trong tủ lạnh để giữ được độ mọng nước suốt cả tuần lễ.',
    image: '/images/OiLe.png',
    imageClassName: 'object-[68%_52%]',
  },
];

const standoutPosts: StandoutPost[] = [
  {
    id: 1,
    title: 'Cẩm nang chọn nho Ninh Thuận chuẩn vị',
    image: '/images/OiLe.png',
    imageClassName: 'object-[35%_65%]',
  },
  {
    id: 2,
    title: '5 loại nước ép mùa thu tăng sức đề kháng',
    image: '/images/Bo.png',
    imageClassName: 'object-[35%_55%]',
  },
  {
    id: 3,
    title: 'Bí quyết làm bánh táo nướng kiểu truyền thống',
    image: '/images/TaoMy.png',
    imageClassName: 'object-[55%_45%]',
  },
  {
    id: 4,
    title: 'Tại sao nên ủng hộ nông sản địa phương?',
    image: '/images/Chuoi.png',
    imageClassName: 'object-[65%_55%]',
  },
];

export default function BlogPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-[1440px] px-3 pb-14 pt-4 sm:px-6 lg:px-8">
        <section className="group relative overflow-hidden rounded-2xl bg-[#9a6524]">
          <Image
            src="/images/TaoMy.png"
            alt="Featured article"
            width={1400}
            height={500}
            className="h-[290px] w-full object-cover object-[52%_42%] opacity-70 transition duration-500 group-hover:scale-[1.04] md:h-[360px]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-2xl px-6 sm:px-10 md:px-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-100">Bài viết nổi bật</p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-5xl">
                Khám Phá Hương Vị Mùa Thu: Táo & Nho Địa Phương
              </h1>
              <p className="mt-4 max-w-xl text-sm text-amber-50/95 md:text-lg">
                Tìm hiểu về những giống táo giòn ngọt và chùm nho mọng nước vừa cập bến vườn nho,
                cùng bộ sưu tập công thức món tráng miệng độc bản từ nông sản địa phương.
              </p>
              <button className="mt-7 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#4f6d42] shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-md">
                Đọc ngay
              </button>
            </div>
          </div>
        </section>

        <section className="mt-6">
          <div className="flex flex-col gap-4 rounded-xl border border-neutral-200 bg-white/85 px-3 py-3 sm:px-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {categories.map((category, index) => (
                  <button
                    key={category}
                    className={
                      index === 0
                        ? 'rounded-full bg-[#9dca97] px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-105'
                        : 'rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm text-neutral-600 transition hover:-translate-y-0.5 hover:border-[#9dca97] hover:text-[#608e5b] hover:shadow-sm'
                    }
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-[320px]">
                <input
                  type="search"
                  placeholder="Tìm kiếm bài viết..."
                  className="h-10 w-full rounded-full border border-neutral-200 bg-neutral-50 pl-4 pr-10 text-sm outline-none transition focus:border-[#9dca97]"
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">⌕</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="grid gap-4 sm:grid-cols-2">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group grid min-h-[126px] grid-cols-[110px_minmax(0,1fr)] overflow-hidden rounded-xl border border-neutral-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  width={220}
                  height={220}
                  className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${article.imageClassName ?? 'object-center'}`}
                />
                <div className="flex flex-col justify-between p-3">
                  <div>
                    <h2 className="line-clamp-2 text-lg font-semibold leading-snug text-neutral-800">{article.title}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-neutral-500">{article.excerpt}</p>
                  </div>
                  <Link href="#" className="mt-3 w-fit text-sm font-medium text-[#8fbc8a] transition hover:text-[#6ea468] hover:underline">
                    Đọc thêm
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-neutral-200 bg-white p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">Bài viết nổi bật mùa này</h3>
              <div className="mt-3 space-y-2">
                {standoutPosts.map((post) => (
                  <Link
                    key={post.id}
                    href="#"
                    className="flex items-center gap-3 rounded-lg border border-neutral-100 bg-neutral-50 p-2 transition hover:-translate-y-0.5 hover:border-neutral-200 hover:bg-neutral-100 hover:shadow-sm"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={40}
                      height={40}
                      className={`h-10 w-10 flex-shrink-0 rounded-md object-cover ${post.imageClassName ?? 'object-center'}`}
                    />
                    <span className="text-sm font-medium text-neutral-700">{post.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-[#edf3ee] p-5">
              <div className="mb-2 text-2xl">🍑</div>
              <h3 className="text-3xl font-semibold leading-tight text-neutral-800">Đăng ký nhận tin tức & ưu đãi mùa vụ</h3>
              <p className="mt-3 text-sm text-neutral-500">
                Nhận ngay thông tin về các đợt thu hoạch mới và mã giảm giá độc quyền cho khách hàng thân thiết.
              </p>
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="mt-5 h-11 w-full rounded-lg border border-neutral-200 bg-white px-4 text-sm outline-none transition focus:border-[#93bd8d]"
              />
              <button className="mt-3 h-11 w-full rounded-lg bg-[#8bb786] text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#77a872] hover:shadow-md">
                Đăng ký ngay
              </button>
            </div>
          </aside>
        </section>
      </div>
    </SiteShell>
  );
}