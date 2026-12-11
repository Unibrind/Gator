import { setUser } from "./config"
import { CommandHandler } from "./CommandHandler"

export const handlerLogin: CommandHandler = (cmdName, ...args) => {
    if (args.length === 0) {
        throw new Error("A username is required");
    }

    setUser(args[0]);
    console.log("L'utilisateur a bien été défini");
};