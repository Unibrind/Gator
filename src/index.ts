import { runCommand , registerCommand } from "./commands";
import { handlerLogin } from "./handlerLogin";
import { CommandsRegistry } from "./CommandsRegistry";
import { handlerRegister, handlerUsers } from "./commands/users";
import { handlerReset } from "./commands/reset";
import { handlerAgg } from "./commands/agg";
import { addfeed, handlerFollowing, handlerFollow, handlerFeeds, handlerUnfollow } from "./commands/feeds";
import { middlewareLoggedIn } from "./middleware";
import { handlerBrowse } from "./commands/posts";

async function main() {
  const args = process.argv;
  const newArgs = args.slice(2);

  if (newArgs.length === 0){
    console.error("utilisateur doit fournir une commande");
    process.exit(1)
  }

  const cmdName = newArgs[0];
  const cmdArgs = newArgs.slice(1);
  const registry: CommandsRegistry = {}

  try {
    registerCommand(registry, "login", handlerLogin);
    registerCommand(registry, "register", handlerRegister);
    registerCommand(registry, "reset", handlerReset);
    registerCommand(registry, "users", handlerUsers);
    registerCommand(registry, "agg", handlerAgg);
    registerCommand(registry, "feeds", handlerFeeds);
    
    registerCommand(registry,"addfeed",middlewareLoggedIn(addfeed));
    registerCommand(registry,"follow",middlewareLoggedIn(handlerFollow));
    registerCommand(registry,"following",middlewareLoggedIn(handlerFollowing));
    registerCommand(registry,"unfollow",middlewareLoggedIn(handlerUnfollow));
    registerCommand(registry,"browse",middlewareLoggedIn(handlerBrowse));

    await runCommand(registry, cmdName, ...cmdArgs);
    process.exit(0);
  }
  catch (error) {
      if (error instanceof Error) {
          console.error(error.message);
      } else {
          console.error("Une erreur inconnue est survenue");
      }
      process.exit(1)
  }

}

main();