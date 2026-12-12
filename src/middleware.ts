import { CommandHandler } from "./commands/commands";
import { readConfig } from "./config";
import { getUser } from "./lib/db/queries/users";
import { User } from "./lib/db/schema";

type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

export function middlewareLoggedIn(
  handler: UserCommandHandler,
): CommandHandler {
  return async (cmdName: string, ...args: string[]) => {
    const currentUser = readConfig().currentUserName;
    if (!currentUser) {
      throw new Error("no user logged in");
    }
    const user = await getUser(currentUser);
    if (!user) {
      throw new Error("user not found");
    }
    await handler(cmdName, user, ...args);
  };
}
