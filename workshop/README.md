# PRP Framework Quick Start Workshop

Get hands-on with the PRP Framework in under 1h using Claude Code, with a real `Angular + Node.js + MongoDB` project.

## Prerequisites

- Node.js (v16+)
- Docker
- Git
- [Claude Code](https://claude.ai/download) installed and authenticated

## Step 1: Setup Project (10 min)

We'll be working with the [Bezkoder Angular 17 + Node.js project](https://github.com/bezkoder/angular-17-node-project). This is a simple CRUD (Create, Read, Update, Delete) application for managing tutorials. It's deliberately simple so we can focus on learning the PRP framework rather than wrestling with complex application logic.

Choose either **Option A** (using Claude Code) or **Option B** (manual setup):

### Option A: Setup with Claude Code

This path requires giving Claude Code permission to execute terminal commands. You have several options:

```bash
# Option 1: Auto-accept file edits only (recommended for beginners)
claude --permission-mode acceptEdits

# Option 2: Skip all permission prompts (use with caution)
claude --dangerously-skip-permissions
```

> **Tip:** You can also approve commands one-by-one in the default mode - Claude Code will ask before executing each command.

Use this prompt to get everything set up:

```
Can you checkout and start the server and client of this project locally?
https://github.com/bezkoder/angular-17-node-project/blob/master/README.md
```

When asked about the database, respond:

```
I do not have any of them, could you help me set up a docker container
with a MongoDB database so we can use the 1st option?
```

### Option B: Manual Setup

```bash
# Clone the repository
git clone https://github.com/bezkoder/angular-17-node-project.git
cd angular-17-node-project

# Start MongoDB in Docker
docker run -d \
  --name mongodb-bezkoder \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:latest

# Setup and start the backend
cd node-express-mongodb-server
npm install
# Edit app/config/db.config.js to match your MongoDB settings if needed
node server.js &

# Setup and start the frontend (in a new terminal)
cd ../angular-17-client
npm install
ng serve --port 8081 &
```

Detailed instructions in https://github.com/bezkoder/angular-17-node-project.git

### Verify Everything Works

You should have:
- MongoDB running in Docker on port 27017
- Node.js backend on http://localhost:8080
- Angular frontend on http://localhost:8081

Test it: Open http://localhost:8081 in your browser and try creating a tutorial.

## Step 2: Create Project Context File (5 min)

Create a `CLAUDE.md` file at the root of your project. This is Claude Code's memory file that persists instructions across sessions.

You can start by following the best practices [this example](https://code.claude.com/docs/en/best-practices#write-an-effective-claude-md), and adjusting it to your project.

**What to include in CLAUDE.md:**
- Project description and tech stack
- How to start/stop services
- Key commands (build, test, lint)
- Project conventions and patterns

### Checkpoints

Test your CLAUDE.md by asking Claude Code:

- **Checkpoint 1:** "Start all the services for this project"
  - Did it work? If not, update your CLAUDE.md with the correct commands.
- **Checkpoint 2:** "Stop all the services"
  - Does Claude Code know how to stop them?

> **Tip:** Claude Code also has **auto-memory** that learns your project patterns automatically. Check it with the `/memory` command.

## Step 3: Install PRP Framework (10 min)

Follow the official PRP Framework installation instructions:

**[PRP Framework README](https://github.com/Wirasm/PRPs-agentic-eng/blob/development/README.md)**

The README contains:
- Installation steps for copying files to your `.claude/` folder
- Overview of all available commands
- Configuration options

### Review the Core Commands

After installation, familiarize yourself with the core PRP workflow commands located in `.claude/commands/prp-core/`:

| Command | Description |
|---------|-------------|
| `/prp-prd` | Interactive PRD generator with implementation phases |
| `/prp-plan` | Create implementation plan (from PRD or free-form input) |
| `/prp-implement` | Execute a plan with validation loops |

## Step 4: Try the PRP Workflow (15 min)

### The Core Workflow

The PRP Framework uses a three-step workflow:

```
/prp-prd → /prp-plan → /prp-implement
```

1. **`/prp-prd`** - Generate a Product Requirements Document interactively
2. **`/prp-plan`** - Create an implementation plan from the PRD (or free-form input)
3. **`/prp-implement`** - Execute the plan with built-in validation loops

### Exercise: Add a Category Field

**Step 1 - Plan:** Run `/prp-plan` with:

```
Add a "category" field to tutorials:
- Required string field in the database model
- Display in tutorial list and detail views
- Editable when creating/updating tutorials
- Add validation
```

**Step 2 - Review:** Read the generated plan carefully. Does it cover:
- Database model changes?
- Backend API updates?
- Frontend form and display changes?

**Step 3 - Execute:** If the plan looks good, run:

```
/prp-implement
```

**Step 4 - Test:**
- Restart your servers
- Create a new tutorial with a category
- Verify it displays correctly

### Key Workflow

```
Describe task → /prp-plan → Review plan → /prp-implement → Test
```

For more complex features, start with `/prp-prd` to generate a full PRD first.

Refer to [The Step-by-Step Process](https://github.com/Wirasm/PRPs-agentic-eng/blob/development/README-for-DUMMIES.md#the-step-by-step-process-) to refresh the workflow and commands.

## Claude Code Tips & Features

### Permission Modes

Claude Code offers several permission modes for different workflows:

| Mode | Flag | Use Case |
|------|------|----------|
| Default | (none) | Ask before each action |
| Accept Edits | `--permission-mode acceptEdits` | Auto-accept file changes |
| Plan Mode | `--permission-mode plan` | Read-only analysis, no execution |
| Bypass | `--dangerously-skip-permissions` | Skip all prompts (isolated environments) |

### Session Management

```bash
claude -c                    # Continue most recent conversation
claude -r "session-name"     # Resume a specific session
```

Use `/session rename "my-feature"` to name your sessions for easy retrieval.

### Useful Commands

| Command | Description |
|---------|-------------|
| `/cost` | See token usage and costs for the session |
| `/memory` | View and edit auto-learned project patterns |
| `/compact` | Compress context when running low on space |
| `/doctor` | Check Claude Code installation health |


### Built-in Subagents

Claude Code has specialized agents for different tasks:
- **Explore** - Fast, read-only codebase analysis
- **Plan** - Research-focused agent for gathering context

These run automatically when appropriate, or you can invoke them via the Task tool.

## Next Steps (Optional)

### Try More Exercises

- **Try `/prp-prd` → `/prp-plan` → `/prp-implement`** - For more complex features that need a full PRD

### Learn More

- [PRP README for DUMMIES](https://github.com/Wirasm/PRPs-agentic-eng/blob/development/README-for-DUMMIES.md) - Complete framework guide
- [Common Mistakes to Avoid](https://github.com/Wirasm/PRPs-agentic-eng/blob/development/README-for-DUMMIES.md#common-mistakes-dont-do-these-)
- [Command Chaining](https://github.com/Wirasm/PRPs-agentic-eng/blob/development/README-for-DUMMIES.md#-command-chaining)
- [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)

## Quick Reference

### Useful Docker Commands

```bash
docker ps                      # Check if MongoDB is running
docker stop mongodb-bezkoder   # Stop MongoDB
docker start mongodb-bezkoder  # Start MongoDB
docker logs mongodb-bezkoder   # View logs
```

### Project Structure

```
angular-17-node-project/
├── angular-17-client/          # Frontend (Angular)
├── node-express-mongodb-server/ # Backend (Node.js + Express)
├── CLAUDE.md                   # Project context for Claude Code
└── .claude/
    └── commands/
        └── prp-core/           # PRP Framework commands
```

### Key Links

- [Project Repository](https://github.com/bezkoder/angular-17-node-project)
- [PRP Framework](https://github.com/Wirasm/PRPs-agentic-eng)
- [Claude Code Documentation](https://docs.anthropic.com/en/docs/claude-code)
