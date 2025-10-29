# Project Overview

This directory contains the configuration and documentation for the BMad Method, a structured, AI-driven workflow for software development. It is not a traditional code project but a methodology to be integrated into other software projects.

The BMad Method defines a complete development lifecycle, from planning and architecture to development and QA, using a team of AI agents. Each agent has a specific role and set of tasks, and they collaborate to move the project forward.

## Directory Overview

The core of the BMad Method is in the `.bmad-core` directory, which contains the following:

*   **`user-guide.md`**: The main documentation for the BMad Method, explaining the workflows, agents, and how to use them.
*   **`core-config.yaml`**: The central configuration file, defining file paths and other settings for the BMad agents.
*   **`workflows/`**: This directory contains YAML files that define the different development workflows, such as `greenfield-fullstack.yaml` for new projects and `brownfield-service.yaml` for existing ones.
*   **`agents/`**: This directory contains Markdown files that define the personas, commands, and dependencies for each AI agent (e.g., `dev.md`, `pm.md`, `architect.md`).
*   **`tasks/`**: This directory contains Markdown files that define the specific tasks that the agents can perform, such as creating documents, analyzing code, or running tests.
*   **`templates/`**: This directory contains templates for various documents that the agents create, such as PRDs, architecture specifications, and user stories.
*   **`checklists/`**: This directory contains checklists used by the agents to ensure quality and completeness.
*   **`data/`**: This directory contains knowledge bases and other data used by the agents.

The `.gemini` directory contains configurations for the Gemini CLI, including agent and task definitions in TOML format.

## Usage

This directory is not a standalone project and does not have build or run commands. Instead, it is a methodology that is intended to be installed into a new or existing software project.

To use the BMad Method, you would typically run the following command in the root of your project:

```bash
npx bmad-method install
```

This will install the BMad Method into your project, creating the `.bmad-core` directory and configuring the AI agents to work with your codebase. You can then interact with the agents through your IDE or the command line to follow the BMad workflow.
