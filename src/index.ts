import { runCommand } from "./commands"
import { handlerLogin } from "./handlerLogin"
import { CommandsRegistry } from "./CommandsRegistry"
import { registerCommand } from "./commands"

function main() {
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
    runCommand(registry, cmdName, ...cmdArgs);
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