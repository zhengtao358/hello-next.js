import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="w-full max-w-xl px-6 py-16 sm:px-10">
        <div className="rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.145] dark:bg-black">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            404
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-10 tracking-tight">
            页面不存在
          </h1>
          <p className="mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            你访问的链接可能已被移动、删除，或输入有误。你可以返回首页继续浏览。
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] sm:w-[160px]"
            >
              返回首页
            </Link>
            <Link
              href="/about"
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] sm:w-[160px]"
            >
              About Next.js
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-500">
          如果你认为这是一个错误链接，请检查 URL 拼写或从首页重新进入。
        </p>
      </main>
    </div>
  );
}