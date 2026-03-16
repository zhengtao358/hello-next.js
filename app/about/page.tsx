import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Next.js",
  description: "介绍 Next.js 的核心能力、渲染模式与 App Router",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-16 sm:px-16">
        <header className="flex flex-col gap-3">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            About
          </p>
          <h1 className="text-3xl font-semibold leading-10 tracking-tight">
            Next.js 是什么？
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Next.js 是一个用于构建全栈 React 应用的框架。它在 React 之上提供路由、服务端渲染与静态生成、
            数据获取、性能优化与部署能力，让你更容易把应用做成“可上线”的形态。
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] sm:w-[158px]"
            >
              返回首页
            </Link>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:w-[158px]"
            >
              官方文档
            </a>
          </div>
        </header>

        <section className="rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.145] dark:bg-black">
          <h2 className="text-lg font-semibold">核心能力</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
            <li>文件路由与布局：App Router 通过目录结构组织页面、布局与嵌套路由。</li>
            <li>渲染策略：SSR、SSG、ISR，以及更细粒度的服务端/客户端组件组合。</li>
            <li>数据获取与缓存：在服务端获取数据，并通过缓存/重新验证提升性能。</li>
            <li>性能优化：自动代码分割、预取、图片优化、流式渲染等。</li>
            <li>全栈能力：Route Handlers 可作为 BFF 接口层，处理鉴权与数据聚合。</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.145] dark:bg-black">
          <h2 className="text-lg font-semibold">App Router（/app）结构</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            App Router 推荐以 <span className="font-mono">layout.tsx</span>{" "}
            组织公共 UI，以 <span className="font-mono">page.tsx</span> 表示页面。
            目录天然就是路由层级。
          </p>

          <div className="mt-4 overflow-auto rounded-xl border border-black/[.08] bg-zinc-50 p-4 font-mono text-xs text-zinc-800 dark:border-white/[.145] dark:bg-[#0f0f0f] dark:text-zinc-200">
            <pre>{`/app
  layout.tsx
  page.tsx
  about/
    page.tsx
  api/
    hello/
      route.ts`}</pre>
          </div>
        </section>

        <section className="rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.145] dark:bg-black">
          <h2 className="text-lg font-semibold">渲染模式怎么选？</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.145] dark:bg-[#0f0f0f]">
              <h3 className="font-semibold">SSG</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                内容变化不频繁，追求极快首屏与 SEO（文档、营销页）。
              </p>
            </div>
            <div className="rounded-xl border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.145] dark:bg-[#0f0f0f]">
              <h3 className="font-semibold">ISR</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                静态速度 + 允许定时更新（博客、商品列表）。
              </p>
            </div>
            <div className="rounded-xl border border-black/[.08] bg-zinc-50 p-4 dark:border-white/[.145] dark:bg-[#0f0f0f]">
              <h3 className="font-semibold">SSR</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                实时性/个性化强（用户中心、仪表盘）。
              </p>
            </div>
          </div>
        </section>

        <footer className="text-sm text-zinc-600 dark:text-zinc-400">
          路径：<span className="font-mono">app/about/page.tsx</span>
        </footer>
      </main>
    </div>
  );
}