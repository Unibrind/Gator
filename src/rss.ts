import { XMLParser } from "fast-xml-parser";


const parser = new XMLParser({
    processEntities: false
});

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



export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
    const response = await fetch(feedURL, {
        headers: {
            "User-Agent": "gator"
        }
    });
    if (!response.ok) {
        throw new Error(`Failed to fetch feed: ${response.status}`);
    }
    const body = await response.text();
    const data = parser.parse(body);

    if (data.rss?.channel === undefined) {
        throw new Error("RSS feed is missing a channel");
    }

    if (data.rss.channel.title === undefined) {
        throw new Error("RSS feed is missing a title");
    }

    if (data.rss.channel.link === undefined) {
        throw new Error("RSS feed is missing a link");
    }

    if (data.rss.channel.description === undefined) {
        throw new Error("RSS feed is missing a description");
    }

    let items: unknown[] = [];
    if (Array.isArray(data.rss.channel.item)){
        items = data.rss.channel.item
    }
    else if (data.rss.channel.item !== undefined && !Array.isArray(data.rss.channel.item)){
        items =[data.rss.channel.item];
    }

    let validItems: RSSItem[] = [];
    for (const item of items) {
        if (typeof item !== "object" || item === null) {
            continue;
        }
        if (
            !("title" in item) || typeof item.title !== "string" || 
            !("link" in item) || typeof item.link !== "string" || 
            !("description" in item) || typeof item.description !== "string" || 
            !("pubDate" in item) || typeof item.pubDate !== "string"
        ){
            continue;
        }
        const itemData: RSSItem = {
            title: item.title,
            link: item.link,
            description: item.description,
            pubDate: item.pubDate
        }
        validItems.push(itemData)
    }
    let validRssFeed: RSSFeed = {
        channel :{
            title: data.rss.channel.title,
            link: data.rss.channel.link,
            description: data.rss.channel.description,
            item: validItems
        }
    }
    return validRssFeed;
}