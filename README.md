# blog-aggregator

i made a command-line RSS blog aggregator built with typescript, node.js, postgres and drizzle.

project from [boot.dev](https://www.boot.dev).

## installation and setup

- node.js (v18+ recommended)
- postgreSQL running locally or in a container

**clone the repo:**
\`\`\`bash
git clone github.com/owenchurch/blog-aggregator.git
cd blog-aggregator
\`\`\`

**install dependencies:**
\`\`\`bash
npm install
\`\`\`

**configure environment:**
ensure your database connection string is configured in your config file (e.g., `~/.gatorconfig.json`):
\`\`\`json
{
"db_url": "postgres://user:password@localhost:5432/gator",
"current_user_name": "your_user"
}
\`\`\`

**run migrations:**
\`\`\`bash
npm run migrate
\`\`\`

**run:**
\`\`\`bash
npm run start <command>
\`\`\`

**commands:**

- `login <name>` - log in as an existing user
- `register <name>` - register and log in as a new user
- `users` - list all registered users
- `reset` - reset all data in the database
- `agg` - fetch and display feeds
- `addfeed <name> <url>` - add a new feed and automatically follow it
- `feeds` - list all feeds in the database
- `follow <url>` - follow an existing feed
- `following` - list feeds followed by the current user
- `unfollow <url>` - unfollow a feed
