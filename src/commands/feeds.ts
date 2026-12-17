import { readConfig } from "../config";
import { getUser } from "../lib/db/queries/users";
import { createFeed, printFeed, getFeeds} from "../lib/db/queries/feeds";
import { CommandHandler } from "../CommandHandler";
import { getFeedByURL } from "../lib/db/queries/feeds";
import { createFeedFollow } from "../lib/db/queries/feed_follows";
import { getFeedFollowsForUser } from "../lib/db/queries/feed_follows";


export const addfeed:CommandHandler = async (cmdName, ...args) =>{
    const config = readConfig();
    const user = await getUser(config.currentUserName);

    if (user === undefined){
        throw new Error("User not found");
    }

    if (args.length < 2){
        throw new Error("Usage: addfeed <name> <url>");
    }

    const feed = await createFeed(args[0], args[1],user.id);
    await createFeedFollow(user.id, feed.id);
    printFeed(feed, user);

}


export const handlerFeeds:CommandHandler = async (cmdName, ...args) =>{
    const result = await getFeeds();

    for (const item of result) {
        console.log(`
            ${item.feedName}
            ${item.feedUrl}
            ${item.userName}
            `)
    }
}


export const handlerFollow: CommandHandler = async (cmdName, ...args) => {
    
    if (args[0] === undefined){
        throw new Error("URL is necessery");
    }
    const validObj = readConfig();

    const currentUserName = await getUser(validObj.currentUserName);
    const feedByURL = await getFeedByURL(args[0]);
    if (currentUserName === undefined){
        throw new Error("aucun utilisateur.");
    }
    if (feedByURL === undefined){
        throw new Error("aucun flux RSS.");
    }
    const result = await createFeedFollow((currentUserName).id, feedByURL.feedData.id);

    console.log(`
        ${result.feedName}
        ${result.userName}`)
};

export const handlerFollowing: CommandHandler = async(cmdName, ...args) => {
    const validObj = readConfig();

    const currentUserName = await getUser(validObj.currentUserName);
    if (currentUserName === undefined){
        throw new Error("aucun utilisateur.");
    }

    const result = await getFeedFollowsForUser(currentUserName.id);
    for (let item of result){
        console.log(item.feedName);
    }
}