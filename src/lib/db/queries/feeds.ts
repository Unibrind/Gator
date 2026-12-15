import { db } from "..";
import { feeds } from "../schema";
import type { Feed, User } from "../schema";


export async function createFeed(name: string, url: string, userId: string) {
    const [result] = await db
    .insert(feeds)
    .values({ 
        name: name, 
        url: url, 
        user_id: userId})
    .returning();

    return result;
}

export function printFeed (feed:Feed, user: User){
    console.log(`
Feed:
  ID: ${feed.id}
  Name: ${feed.name}
  URL: ${feed.url}
  User:
    ID: ${user.id}
    Name: ${user.name}`
);
}