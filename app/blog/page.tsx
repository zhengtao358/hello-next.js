import Link from "next/link";

type BlogPreview = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readingMinutes: number;
};

const posts: BlogPreview[] = [
  {
    slug: "nextjs-why",
    title: "为什么选择 Next.js：从 React 到全栈框架",
    excerpt:
      "当应用需要路由、SSR/SSG、SEO、图片优化与更好的部署体验时，Next.js 提供了一套默认最优的全栈能力。",
    date: "2026-03-11",
    tags: ["Next.js", "React", "架构"],
    readingMinutes: 6,
  },
  {
    slug: "app-router-notes",
    title: "App Router 速记：布局、缓存与渲染策略",
    excerpt:
      "用 /app 组织页面，理解 layout/page、Server/Client Components、以及何时选择 SSR/SSG/ISR。",
    date: "2026-03-11",
    tags: ["App Router", "SSR", "性能"],
    readingMinutes: 8,
  },
];

function Tag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/[.08] bg-white px-2.5 py-1 text-xs text-zinc-700 dark:border-white/[.145] dark:bg-black dark:text-zinc-200">
      {label}
    </span>
  );
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-3xl px-6 py-16 sm:px-16">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Blog
          </p>
          <h1 className="text-3xl font-semibold leading-10 tracking-tight">
            博客文章
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            这里是两篇示例文章卡片预览。点击卡片可进入详情页（路由：
            <span className="font-mono">/blog/[slug]</span>）。
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] sm:w-[160px]"
            >
              返回首页
            </Link>
            <Link
              href="/about"
              className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:w-[160px]"
            >
              About Next.js
            </Link>
          </div>
        </header>

        <section className="mt-10 grid gap-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm transition-colors hover:bg-zinc-50 dark:border-white/[.145] dark:bg-black dark:hover:bg-[#0f0f0f]"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h2 className="text-lg font-semibold text-zinc-900 group-hover:underline dark:text-zinc-50">
                    {post.title}
                  </h2>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {post.date} · {post.readingMinutes} 分钟阅读
                  </span>
                </div>

                <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <Tag key={t} label={t} />
                  ))}
                </div>

                <div className="pt-1 text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  进入阅读 →
                </div>
              </div>
            </Link>
          ))}
        </section>

        <footer className="mt-10 text-xs text-zinc-500 dark:text-zinc-500">
          这是一个静态示例列表。后续可接入 MDX、Contentlayer、CMS 或数据库来生成文章。
        </footer>
      </main>
    </div>
  );
}