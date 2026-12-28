import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { ThemeProvider, useTheme } from "next-themes";
import { MDXProvider } from "nextra/mdx";
import { Pre, Code, Table, Tr, Th, Td } from "nextra/components";
import Icon from "./Icons";
import JournalHome from "./JournalHome";
import { metaStrings } from "../utils/strings";
import { getAlbum, URL } from "../utils/constants";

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
  const showDates =
    !home && new Set(list.map((p) => Date.parse(p.frontMatter.date))).size > 1;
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
            {showDates && <PostDate date={post.date} format={format} />}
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
  const featured = ["training", "globe", "rover"];
  const rank = (post) => {
    const index = featured.indexOf(post.name);
    return index < 0 ? featured.length : index;
  };
  const posts = published(pageMap).sort(
    (a, b) =>
      Date.parse(b.frontMatter.date) - Date.parse(a.frontMatter.date) ||
      rank(a) - rank(b),
  );
  const tag = meta.type === "tag" ? query.tag : null;
  const home = pathname === "/";
  const article = !meta.type || meta.type === "post";
  const title =
    getAlbum(query.album)?.title ||
    (tag ? "#" + tag : meta.title || pageOpts.title);
  const pageTitle = home ? title : title + " | James Hurley";
  const description = meta.description || metaStrings.description;
  const url = metaStrings.url + pathname;
  const image = meta.cover
    ? URL + "/" + meta.cover + ".jpeg"
    : metaStrings.url + "/static/assets/images/about_meta.png";
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
    >
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta property="og:site_name" content={metaStrings.title} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:type" content={article ? "article" : "website"} />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        {!pathname.includes("[") && <meta property="og:url" content={url} />}
        <meta
          name="twitter:card"
          content={meta.cover ? "summary_large_image" : "summary"}
        />
        <meta name="twitter:site" content={metaStrings.twitterSite} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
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
