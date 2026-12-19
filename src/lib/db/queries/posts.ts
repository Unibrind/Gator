import { db } from "..";
import { posts, feeds, feed_follows } from "../schema";
import { eq, desc } from "drizzle-orm";


export async function createPost(
    title:string, 
    url:string, 
    description:string | null, 
    publishedAt:Date, 
    feedId:string
) {
  const [result] = await db
  .insert(posts)
  .values({ 
    title: title,
    url: url,
    description: description,
    publishedAt: publishedAt,
    feedId: feedId})
  .onConflictDoNothing()
  .returning();
  return result;
}


export async function getPostsForUser(userId: string, limit: number) {
    const result = await db
    .select()
    .from(posts)
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .innerJoin(feed_follows, eq(feeds.id , feed_follows.feed_id))
    .where(eq(feed_follows.user_id, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit)

    return result;
}