import Link from "next/link";
import { notFound } from "next/navigation";

type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  tags: string[];
  content: Array<
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "ul"; items: string[] }
    | { type: "code"; code: string }
  >;
};

const posts: BlogPost[] = [
  {
    slug: "nextjs-why",
    title: "为什么选择 Next.js：从 React 到全栈框架",
    excerpt:
      "当应用需要路由、SSR/SSG、SEO、图片优化与更好的部署体验时，Next.js 提供了一套默认最优的全栈能力。",
    date: "2026-03-11",
    readingMinutes: 6,
    tags: ["Next.js", "React", "架构"],
    content: [
      {
        type: "p",
        text: "很多时候我们从 React 开始，但很快就会遇到：路由怎么组织？SEO 怎么做？首屏怎么更快？接口层怎么放？构建与部署怎么稳定？Next.js 把这些变成了一套可落地的默认方案。",
      },
      { type: "h2", text: "Next.js 带来的“默认最优”" },
      {
        type: "ul",
        items: [
          "路由与布局：用目录结构自然组织页面、布局与嵌套路由。",
          "渲染策略：根据页面需求选择 SSR/SSG/ISR，并兼顾性能与更新频率。",
          "性能优化：自动代码分割、预取、图片优化与流式渲染等。",
          "全栈能力：Route Handlers 可作为 BFF，做鉴权、聚合与边缘逻辑。",
        ],
      },
      { type: "h2", text: "适合哪些场景？" },
      {
        type: "p",
        text: "如果你在做内容站、营销页、Dashboard、工具站、或需要更强 SEO 的业务页面，Next.js 基本可以覆盖大部分 Web 应用需求，并且部署体验非常顺滑。",
      },
    ],
  },
  {
    slug: "app-router-notes",
    title: "App Router 速记：布局、缓存与渲染策略",
    excerpt:
      "用 /app 组织页面，理解 layout/page、Server/Client Components、以及何时选择 SSR/SSG/ISR。",
    date: "2026-03-11",
    readingMinutes: 8,
    tags: ["App Router", "SSR", "性能"],
    content: [
      {
        type: "p",
        text: "App Router 的核心是“以布局组织 UI”和“在服务端优先渲染”。你可以把公共结构放在 layout.tsx，而把页面内容放在 page.tsx。",
      },
      { type: "h2", text: "目录结构就是路由结构" },
      {
        type: "code",
        code: `/app
  layout.tsx
  page.tsx
  blog/
    page.tsx
    [slug]/
      page.tsx`,
      },
      { type: "h2", text: "渲染策略快速选择" },
      {
        type: "ul",
        items: [
          "SSG：内容稳定、追求极致速度（文档/营销页）。",
          "ISR：需要定时更新但仍要接近静态速度（博客/列表页）。",
          "SSR：强实时/强个性化（用户中心/数据面板）。",
        ],
      },
      { type: "h2", text: "关于缓存的直觉" },
      {
        type: "p",
        text: "建议先按业务需求决定数据是否需要“实时”，再考虑缓存与重新验证。多数内容页并不需要每次请求都重新生成。",
      },
    ],
  },
];

function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-3xl px-6 py-16 sm:px-16">
        <Link
          href="/blog"
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← 返回 Blog
        </Link>

        <header className="mt-4">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight">
            {post.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readingMinutes} 分钟阅读</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center rounded-full border border-black/[.08] bg-white px-2.5 py-1 text-xs text-zinc-700 dark:border-white/[.145] dark:bg-black dark:text-zinc-200"
              >
                {t}
              </span>
            ))}
          </div>

          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            {post.excerpt}
          </p>
        </header>

        <article className="mt-10 rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.145] dark:bg-black">
          <div className="flex flex-col gap-4">
            {post.content.map((block, idx) => {
              if (block.type === "h2")
                return (
                  <h2 key={idx} className="text-lg font-semibold">
                    {block.text}
                  </h2>
                );
              if (block.type === "p")
                return (
                  <p
                    key={idx}
                    className="text-sm leading-7 text-zinc-700 dark:text-zinc-300"
                  >
                    {block.text}
                  </p>
                );
              if (block.type === "ul")
                return (
                  <ul
                    key={idx}
                    className="list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    {block.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              return (
                <pre
                  key={idx}
                  className="overflow-auto rounded-xl border border-black/[.08] bg-zinc-50 p-4 text-xs text-zinc-800 dark:border-white/[.145] dark:bg-[#0f0f0f] dark:text-zinc-200"
                >
                  <code>{block.code}</code>
                </pre>
              );
            })}
          </div>
        </article>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
      </main>
    </div>
  );
}