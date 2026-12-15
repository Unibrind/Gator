import { readConfig } from "../config";
import { getUser } from "../lib/db/queries/users";
import { createFeed, printFeed } from "../lib/db/queries/feeds";
import { CommandHandler } from "../CommandHandler";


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
    printFeed(feed, user);
}