
# CLI AI Agent

An AI-powered command-line agent built with JavaScript, LangChain, and LangGraph. It uses Groq LLM to understand natural language instructions and interact with the local file system through tool calling.

## Features

- **AI-powered Interaction:** Understands natural language instructions.
- **File Creation & Updates:** Creates new files or updates existing ones.
- **File Reading:** Reads multiple files and understands their contents.
- **Directory Exploration:** Recursively lists files and folders.
- **Tool Calling:** Uses tools based on user instructions.
- **Human Approval:** Requests confirmation before creating or updating files.
- **Streaming Responses:** Displays AI responses directly in the terminal.
- **Graph-based Workflow:** Manages AI and tool execution using LangGraph.

## Tech Stack

- JavaScript (Node.js)
- LangChain
- LangGraph
- Groq API
- Zod

## Project Structure

```text
00015-cli-ai/
│
├── src/
│   ├── ai/
│   │   ├── graph/
│   │   │   ├── graph.js
│   │   │   └── node.js
│   │   │
│   │   └── tools/
│   │       └── file.tool.js
│   │
│   ├── utils/
│   │   ├── constant.js
│   │   ├── file.utils.js
│   │   └── readline.js
│   │
│   └── main.js
│
├── cli.js
├── package.json
├── package-lock.json
├── README.md
└── structure.txt
```

## Available Tools

| Tool | Description |
|---|---|
| `upsertFiles` | Creates or updates multiple files. |
| `readFiles` | Reads the contents of multiple files. |
| `listFiles` | Recursively lists files in a directory. |

## Architecture

The agent uses LangGraph to manage its execution workflow.

```text
       User Input
            |
            v
         LLM Node
            |
            v
       Tool Calls?
        /      \
      Yes       No
       |         |
       v         v
    Tool Node    END
       |
       v
     LLM Node
       |
       v
    Response
```

### Workflow

1. The user enters an instruction through the CLI.
2. The LLM processes the instruction.
3. If a tool is required, LangGraph routes execution to the Tool Node.
4. The Tool Node executes the requested file operation.
5. The result is passed back to the LLM.
6. The process continues until the LLM provides a final response.

## Groq API Configuration

The agent asks the user for their Groq API key during initial setup and saves it in the root directory for subsequent use.

**Note:** Keep your API key private and never commit it to GitHub. Add the API key file to `.gitignore`.

## Usage

Start the CLI agent:

```bash
node cli.js
```

Example instructions:

```text
[User]: List all files in my project.

[User]: Read the package.json file.

[User]: Create a utils.js file with an add function.

[User]: Update the existing config file.
```

To exit the CLI:

```text
/bye
```

## Future Scope

- Support for additional development tools.
- Improved error handling and file operations.
- More advanced codebase understanding.
- Expanded AI agent capabilities.

---

**CLI AI Agent** — Bringing AI-powered file management to your terminal.
