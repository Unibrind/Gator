import { runCommand } from "./commands";
import { handlerLogin } from "./handlerLogin";
import { CommandsRegistry } from "./CommandsRegistry";
import { registerCommand } from "./commands";
import { handlerRegister } from "./commands/users";
import { handlerReset } from "./commands/reset";
import { handlerUsers } from "./commands/users";
import { handlerAgg } from "./commands/agg";
import { addfeed } from "./commands/feeds";
import { handlerFeeds } from "./commands/feeds";
import { handlerFollow } from "./commands/feeds";
import { handlerFollowing } from "./commands/feeds";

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
    registerCommand(registry, "addfeed", addfeed);
    registerCommand(registry, "feeds", handlerFeeds);
    registerCommand(registry, "follow", handlerFollow);
    registerCommand(registry, "following", handlerFollowing);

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