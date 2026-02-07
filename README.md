# create-taskdown

Create a new [Taskdown](https://github.com/sidarora28/taskdown) project with one command.

## Usage

```bash
npx create-taskdown
```

That's it! This will:
1. Ask for a project directory name
2. Download Taskdown from GitHub
3. Install dependencies automatically
4. Optionally run the interactive setup wizard

## What You Get

After running `npx create-taskdown`, you'll have:

- ✅ Full Taskdown installation
- ✅ Web-based IDE with Monaco editor
- ✅ Interactive setup wizard to create your projects
- ✅ Quick capture files (inbox.md, tasks.md)
- ✅ Optional LLM-powered project inference

## Manual Steps (if you prefer)

If you prefer to see each step:

```bash
# Clone the repository
git clone https://github.com/sidarora28/taskdown.git
cd taskdown

# Install dependencies
npm install

# Run setup wizard
npm run setup
```

## Requirements

- Node.js 18 or higher
- Git (for cloning)

## What is Taskdown?

Taskdown is a markdown-first task management system with:
- Plain text files (no vendor lock-in)
- Web-based IDE for editing
- AI-powered project inference (optional)
- Time-based dashboard (Today/This Week/Later)
- Auto-sync between daily and project files

Learn more: https://github.com/sidarora28/taskdown

## License

MIT
