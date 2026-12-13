import { createUser } from "../lib/db/queries/users";
import { setUser } from "../config";
import { CommandHandler } from "../CommandHandler";
import { getUsers } from "../lib/db/queries/users";
import { readConfig } from "../config";


export const handlerRegister: CommandHandler = async(cmdName, ...args) => {
    if (args.length === 0){
        throw new Error("utilisateur doit fournir un username");
    }
    const username = await createUser(args[0]);
    setUser(username.name);
    console.log(`the ${username.name} was created`);
};

export const handlerUsers: CommandHandler = async(cmdName, ...args) => {
    const allUsers = await getUsers();
    const config = readConfig();

    for (let user of allUsers){
        if (user.name === config.currentUserName){
            console.log(`* ${user.name} (current)`);
            continue;
        }
        console.log(`* ${user.name}`);
    }
}