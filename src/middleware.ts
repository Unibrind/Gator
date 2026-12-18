import { MiddlewareLoggedIn } from "./CommandHandler"
import { readConfig } from "./config";
import { getUser } from "./lib/db/queries/users";

export const middlewareLoggedIn: MiddlewareLoggedIn = (handler) => {
    return async (cmdName, ...args) => {
        const config = readConfig();
        const user = await getUser(config.currentUserName);
        if (user === undefined) {
            throw new Error("User not found");
        }

        await handler(cmdName, user, ...args)
    };
};