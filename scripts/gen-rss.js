const { promises: fs } = require("fs");
const path = require("path");
const RSS = require("rss");
const matter = require("gray-matter");

async function generate() {
  const feed = new RSS({
    title: "James Hurley",
    site_url: "https://blog.jameshurley.ie",
    feed_url: "https://blog.jameshurley.ie/feed.xml",
  });

  const posts = await fs.readdir(path.join(__dirname, "..", "pages", "posts"));

  await Promise.all(
    posts.map(async (name) => {
      if (name.startsWith("index.") || !/\.mdx?$/.test(name)) return;

      const content = await fs.readFile(
        path.join(__dirname, "..", "pages", "posts", name),
      );
      const frontmatter = matter(content);
      if (frontmatter.data.draft) return;

      feed.item({
        title: frontmatter.data.title,
        url: "https://blog.jameshurley.ie/posts/" + name.replace(/\.mdx?/, ""),
        date: frontmatter.data.date,
        description: frontmatter.data.description,
        categories: [frontmatter.data.tag]
          .flat()
          .filter(Boolean)
          .flatMap((tag) => tag.split(/,\s*/)),
        author: frontmatter.data.author,
      });
    }),
  );

  await fs.writeFile("./public/feed.xml", feed.xml({ indent: true }));
}

generate();
