import { XMLParser } from "fast-xml-parser";

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string) {
  const parser = new XMLParser({ processEntities: false });

  const res = await fetch(feedURL, { headers: { "User-Agent": "gator" } });
  const text = await res.text();

  const data = parser.parse(text);

  if (!data.rss?.channel) {
    throw new Error("not a valid RSS feed");
  }

  const channel = data.rss.channel;

  if (!channel.title || !channel.link || !channel.description) {
    throw new Error("failed to parse channel");
  }

  let items: any[] = [];
  if (channel.item) {
    items = Array.isArray(channel.item) ? channel.item : [channel.item];
  }

  const rssItems: RSSItem[] = [];
  for (const item of items) {
    if (!item.title || !item.link || !item.description || !item.pubDate) {
      continue;
    }
    rssItems.push({
      title: item.title,
      link: item.link,
      description: item.description,
      pubDate: item.pubDate,
    });
  }

  const rss: RSSFeed = {
    channel: {
      title: channel.title,
      link: channel.link,
      description: channel.description,
      item: rssItems,
    },
  };

  return rss;
}
