import { eq, sql } from "drizzle-orm";
import { db } from "..";
import { feeds, users } from "../schema";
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


export async function getFeeds(){
    const result = await db
    .select({
        feedName: feeds.name, 
        feedUrl: feeds.url,
        userName: users.name
    })
    .from(feeds)
    .innerJoin(users,
        eq(feeds.user_id, users.id));
    
    return result;
}

export async function getFeedByURL(url:string) {
    const result = await db
    .select({
        feedData: feeds,
    })
    .from(feeds)
    .where(eq(feeds.url,url));

    return result[0];
}

export async function markFeedFetched (feedId: string){
    await db
        .update(feeds)
        .set({
            lastFetchedAt: new Date(),
            updatedAt: new Date()
        })
        .where(
            eq(feeds.id, feedId)
        );
}


export async function getNextFeedToFetch() {
    const result = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} ASC NULLS FIRST`)
    .limit(1);

    return result[0];
}