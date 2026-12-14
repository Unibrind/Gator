import { fetchFeed } from "../rss";
import { CommandHandler } from "../CommandHandler";

export const handlerAgg: CommandHandler = async () =>{
    const feed = await fetchFeed("https://www.wagslane.dev/index.xml");
    console.log(JSON.stringify(feed, null, 2));
}