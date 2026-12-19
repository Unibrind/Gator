import { UserCommandHandler } from "../CommandHandler";
import { getPostsForUser } from "../lib/db/queries/posts";

export const handlerBrowse: UserCommandHandler = async (cmdName, user, ...args) => {
    const valeur = parseInt(args[0] ?? "2");
    const posts = await getPostsForUser(user.id, valeur);

    for (const post of posts) {
        console.log(
            post.posts.title,
            post.posts.url
        )
    }
};