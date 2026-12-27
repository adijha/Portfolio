import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";

export async function GET(context: APIContext) {
    const posts = await getCollection("blog", ({ data }) => !data.draft);

    return rss({
        title: "Aditya Kumar Jha's blog",
        description: "Posts by Aditya Kumar Jha on software engineering, building startups, distribution and fitness.",
        site: context.site!,
        items: posts
            .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime())
            .map(({ id, data }) => ({
                title: data.title,
                description: data.description,
                pubDate: data.publishedAt,
                link: `/blog/${id}/`,
            })),
        customData: "<language>en</language>",
    });
}
