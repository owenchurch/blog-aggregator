import { readConfig, setUser } from "../config";
import {
  createFeedFollow,
  deleteFeedFollow,
  getFeedFollowsForUser,
} from "../lib/db/queries/feed-follows";
import {
  createFeed,
  getFeedByURL,
  getFeeds,
  getUserById,
} from "../lib/db/queries/feeds";
import {
  createUser,
  getUser,
  deleteUsers,
  getUsers,
} from "../lib/db/queries/users";
import { Feed, User } from "../lib/db/schema";
import { fetchFeed } from "../lib/rss";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }
  const user = args[0];
  const account = await getUser(user);

  if (account === undefined) {
    throw new Error(`no user with username ${user}`);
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

  console.log(`user ${user} has been created`);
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

export async function handlerAgg() {
  const res = await fetchFeed("https://www.wagslane.dev/index.xml");
  console.log(JSON.stringify(res, null, 2));
}

export async function handlerAddFeed(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 2) {
    throw new Error(`usage: ${cmdName} <name> <url>`);
  }

  const name = args[0];
  const url = args[1];

  const feed = await createFeed(name, url, user.id);
  const follow = await createFeedFollow(feed.id, user.id);

  console.log("feed created successfully!");
  printFeed(feed, user);
  console.log(`${follow.userName} now follows ${follow.feedName}`);
}

function printFeed(feed: Feed, user: User) {
  console.log(`* id:            ${feed.id}`);
  console.log(`* created:       ${feed.createdAt}`);
  console.log(`* updated:       ${feed.updatedAt}`);
  console.log(`* name:          ${feed.name}`);
  console.log(`* URL:           ${feed.url}`);
  console.log(`* user:          ${user.name}`);
}

export async function handlerFeeds() {
  const feeds = await getFeeds();

  for (const feed of feeds) {
    const id = feed.user_id;
    const user = await getUserById(id);
    printFeed(feed, user);
  }
}

export async function handlerFollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <url>`);
  }
  const url = args[0];

  const feed = await getFeedByURL(url);
  if (!feed) throw new Error("feed not found");

  const follow = await createFeedFollow(feed.id, user.id);

  console.log(`${follow.userName} followed ${follow.feedName}`);
}

export async function handlerFollowing(_cmdName: string, user: User) {
  const currentUser = readConfig().currentUserName;

  const follows = await getFeedFollowsForUser(user.id);

  for (const f of follows) {
    console.log(f.feedName);
  }
}

export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <url>`);
  }
  const url = args[0];

  const feed = await getFeedByURL(url);
  if (!feed) throw new Error("feed not found");

  await deleteFeedFollow(feed.id, user.id);

  console.log(`${user.name} unfollowed ${feed.name}`);
}
