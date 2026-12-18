import { createFeed, printFeed, getFeeds, getFeedByURL} from "../lib/db/queries/feeds";
import { CommandHandler, UserCommandHandler } from "../CommandHandler";
import { createFeedFollow, getFeedFollowsForUser, commandUnfollow } from "../lib/db/queries/feed_follows";



export const addfeed:UserCommandHandler = async (cmdName, user, ...args) =>{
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


export const handlerFollow: UserCommandHandler = async (cmdName, user, ...args) => {
    if (args[0] === undefined){
        throw new Error("URL is necessery");
    }

    const feedByURL = await getFeedByURL(args[0]);
    if (feedByURL === undefined){
        throw new Error("aucun flux RSS.");
    }

    const result = await createFeedFollow((user.id), feedByURL.feedData.id);
    console.log(`
        ${result.feedName}
        ${result.userName}`)
};


export const handlerFollowing: UserCommandHandler = async(cmdName, user, ...args) => {

    const result = await getFeedFollowsForUser(user.id);
    for (let item of result){
        console.log(item.feedName);
    }
}


export const handlerUnfollow: UserCommandHandler = async(cmdName, user, ...args) => {
    if (args[0] === undefined) {
        throw new Error("URL is necessery");
    }

    const feedByURL = await getFeedByURL(args[0]);
    if (feedByURL === undefined) {
        throw new Error("aucun flux RSS.");
    }

    await commandUnfollow(user.id, feedByURL.feedData.id);
}