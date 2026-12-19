import { fetchFeed } from "../rss";
import { CommandHandler } from "../CommandHandler";
import { getNextFeedToFetch, markFeedFetched } from "../lib/db/queries/feeds";
import { createPost } from "../lib/db/queries/posts";

function handleError(error: unknown) {
    console.error(error);
}

export const handlerAgg: CommandHandler = async (cmdName: string, ...args: string[]) =>{
    if (args[0] === undefined){
        throw new Error("timer no existe");
    }
    const timeBetweenRequests = parseDuration(args[0])
    console.log(`Collecting feeds every ${args[0]}...`);

    scrapeFeeds().catch(handleError);
    const interval = setInterval(() => {
        scrapeFeeds().catch(handleError);
    }, timeBetweenRequests);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log("Shutting down feed aggregator...");
            clearInterval(interval);
            resolve();
        });
    });
}

export async function scrapeFeeds() {
    const result = await getNextFeedToFetch();
    if (result === undefined){
        throw new Error("no Feeds")
    }

    const fetchFeedResult = await fetchFeed(result.url);
    await markFeedFetched(result.id);

    for (let item of fetchFeedResult.channel.item) {
        await createPost(
            item.title, 
            item.link, 
            item.description, 
            new Date(item.pubDate), 
            result.id);
    }
}

export function parseDuration(durationStr: string): number {
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);
    if (match === null) {
        throw new Error("Invalid duration format");
    }

    let amount = parseInt(match[1]);
    const unit = match[2];

    switch (unit) {
        case "ms":
            amount = amount * 1
            break;
        case "s":
            amount = amount * 1000
            break;
        case "m":
            amount = amount * 60000
            break;
        case "h":
            amount = amount * 3600000
            break;
    }
    return amount;
}