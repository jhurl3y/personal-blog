import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { ThemeProvider, useTheme } from "next-themes";
import { MDXProvider } from "nextra/mdx";
import { Pre, Code, Table, Tr, Th, Td } from "nextra/components";
import Icon from "./Icons";
import JournalHome from "./JournalHome";
import { getAlbum } from "../utils/constants";

const mdxComponents = {
  h1: () => null,
  pre: Pre,
  code: Code,
  table: Table,
  tr: Tr,
  th: Th,
  td: Td,
  a: ({ href, ...props }) =>
    href?.startsWith("/") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} {...props} />
    ),
};

function Header() {
  const { pathname } = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const writing =
    pathname.startsWith("/posts") || pathname.startsWith("/tags/");
  return (
    <header className="wrap bar">
      <Link href="/" className="brand">
        James Hurley
      </Link>
      <nav aria-label="Main">
        <Link href="/posts" aria-current={writing ? "page" : undefined}>
          Writing
        </Link>
        <Link
          href="/photos"
          aria-current={pathname.startsWith("/photos") ? "page" : undefined}
        >
          Photos
        </Link>
      </nav>
      <button
        type="button"
        className="theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        aria-label="Toggle dark mode"
      >
        <Icon name="moon" size={18} />
        <Icon name="sun" size={18} />
      </button>
    </header>
  );
}

const getTags = ({ tag }) =>
  (Array.isArray(tag) ? tag : (tag || "").split(","))
    .map((t) => t.trim())
    .filter(Boolean);

function PostDate({ date, format }) {
  if (!date) return null;
  const published = new Date(date);
  return <time dateTime={published.toISOString()}>{format(published)}</time>;
}

function published(entries) {
  return entries.flatMap((page) =>
    page.children
      ? published(page.children)
      : page.route?.startsWith("/posts/") &&
          !page.frontMatter?.draft &&
          !page.name.startsWith("_")
        ? [page]
        : [],
  );
}

function Writing({ posts, tag, home, format }) {
  const list = tag
    ? posts.filter((p) => getTags(p.frontMatter).includes(tag))
    : posts;
  return (
    <section>
      <div className="section-title">
        <h1>{tag ? "#" + tag : home ? "Latest writing" : "Writing"}</h1>
        {(tag || (home && posts.length > 3)) && (
          <Link className="text-link" href="/posts">
            All posts <Icon name="arrow" size={16} />
          </Link>
        )}
      </div>
      {(home ? list.slice(0, 3) : list).map(({ route, frontMatter: post }) => (
        <article className="entry" key={route}>
          <Link href={route}>
            <h2>{post.title}</h2>
            <PostDate date={post.date} format={format} />
            {post.description && <p>{post.description}</p>}
          </Link>
        </article>
      ))}
      {!list.length && <p>No posts here yet.</p>}
    </section>
  );
}

export default function JournalLayout({
  children,
  pageOpts,
  themeConfig: config,
}) {
  const { pathname, query } = useRouter();
  const { frontMatter: meta, pageMap } = pageOpts;
  const posts = published(pageMap).sort(
    (a, b) => Date.parse(b.frontMatter.date) - Date.parse(a.frontMatter.date),
  );
  const tag = meta.type === "tag" ? query.tag : null;
  const home = pathname === "/";
  const article = !meta.type || meta.type === "post";
  const title =
    getAlbum(query.album)?.title ||
    (tag ? "#" + tag : meta.title || pageOpts.title);
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
    >
      <Head>
        <title>{home ? title : title + " | James Hurley"}</title>
      </Head>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" className="wrap">
        {(home || meta.type === "posts" || meta.type === "tag") && (
          <Writing
            posts={posts}
            tag={tag}
            home={home}
            format={config.dateFormatter}
          />
        )}
        {home && <JournalHome />}
        {article && (
          <article className="article">
            <Link className="text-link" href="/posts">
              <Icon name="back" size={16} /> All posts
            </Link>
            <h1>{title}</h1>
            <div className="post-meta">
              <PostDate date={meta.date} format={config.dateFormatter} />
              {getTags(meta).map((tag) => (
                <Link key={tag} href={"/tags/" + encodeURIComponent(tag)}>
                  #{tag}
                </Link>
              ))}
            </div>
            <div className="prose">
              <MDXProvider components={mdxComponents}>{children}</MDXProvider>
            </div>
          </article>
        )}
        {!home && meta.type === "page" && children}
      </main>
      <footer className="wrap footer">
        <a href={config.portfolio}>
          Portfolio <Icon name="northeast" size={14} />
        </a>
        <Link href="/referrals">Referrals</Link>
        <a href="/feed.xml">RSS</a>
      </footer>
    </ThemeProvider>
  );
}
