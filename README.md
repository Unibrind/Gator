# Gator

Gator is a command-line RSS feed aggregator written in TypeScript. It allows users to register, follow RSS feeds, collect posts, and browse the latest articles directly from the terminal.

## Requirements

Before using Gator, make sure you have installed:

- [Node.js](https://nodejs.org/) (version 22.15.0 or later)
- [PostgreSQL](https://www.postgresql.org/)
- npm (included with Node.js)

## Installation

Clone the repository:

```bash
git clone https://github.com/Unibrind/Gator.git
cd Gator
```

Install the dependencies:

```bash
npm install
```

## Database Setup

Gator uses PostgreSQL to store users, RSS feeds, feed subscriptions, and posts.

Create a PostgreSQL database for the application, then configure the connection.

Run the database migrations:

```bash
npm run migrate
```

## Configuration

Gator requires a configuration file named `.gatorconfig.json` in your home directory.

Create the file:

```bash
touch ~/.gatorconfig.json
```

Add the following configuration, replacing the database credentials with your own:

```json
{
  "db_url": "postgres://USER:PASSWORD@localhost:5432/gator",
  "current_user_name": ""
}
```

- `db_url`: Your PostgreSQL connection string.
- `current_user_name`: The currently logged-in Gator user.

## Running Gator

Run commands using:

```bash
npm run start <command> [arguments]
```

## Available Commands

### User Commands

Register a new user:

```bash
npm run start register <username>
```

Log in as an existing user:

```bash
npm run start login <username>
```

List all registered users:

```bash
npm run start users
```

### RSS Feed Commands

Add a new RSS feed:

```bash
npm run start addfeed <name> <url>
```

List all registered feeds:

```bash
npm run start feeds
```

Follow an RSS feed:

```bash
npm run start follow <url>
```

List the feeds followed by the current user:

```bash
npm run start following
```

Unfollow an RSS feed:

```bash
npm run start unfollow <url>
```

### Aggregator Commands

Start collecting posts from RSS feeds:

```bash
npm run start agg <duration>
```

Example:

```bash
npm run start agg 10s
```

Supported duration units:

- `ms`: milliseconds
- `s`: seconds
- `m`: minutes
- `h`: hours

Press `Ctrl+C` to stop the aggregator.

### Browse Posts

Browse the latest posts from feeds followed by the current user:

```bash
npm run start browse
```

By default, this displays the 2 latest posts.

You can specify the number of posts to display:

```bash
npm run start browse 5
```

## Example Workflow

Register a user:

```bash
npm run start register alice
```

Add an RSS feed:

```bash
npm run start addfeed "Hacker News" https://hnrss.org/newest
```

Follow the feed:

```bash
npm run start follow https://hnrss.org/newest
```

Start the aggregator:

```bash
npm run start agg 10s
```

Once posts have been collected, browse them:

```bash
npm run start browse 5
```

## Technologies Used

- TypeScript
- Node.js
- PostgreSQL
- Drizzle ORM
- fast-xml-parser
- RSS
