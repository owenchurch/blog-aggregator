import { readConfig, setUser } from "./config";
import {
  createUser,
  getUser,
  deleteUsers,
  getUsers,
} from "./lib/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }
  const user = args[0];
  const account = await getUser(user);

  if (account === undefined) {
    throw new Error(`no user with username ${user}.`);
  }

  setUser(user);

  console.log("user switched successfully!");
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }
  const user = args[0];

  await createUser(user);
  setUser(user);

  console.log(`user ${user} has been created.`);
}

export async function handlerReset() {
  await deleteUsers();
  console.log("database reset successfully!");
}

export async function handlerUsers() {
  const currentUser = readConfig().currentUserName;
  const users = await getUsers();

  for (const user of users) {
    if (user.name === currentUser) {
      console.log(` * ${user.name} (current)`);
    } else {
      console.log(` * ${user.name}`);
    }
  }
}
