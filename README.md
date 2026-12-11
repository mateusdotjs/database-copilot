# Database Copilot

Ask a question about a store's sales data in plain language and get back a table with the answer. Behind the input box, a small LangGraph agent reads the database schema, writes a read-only PostgreSQL query, runs it, and sends the rows straight to the UI.

This is a learning project about agents, tool calling, and text-to-SQL. The interesting part is the agent loop and the guardrails around it. Everything else exists to host it.

## How it works

```mermaid
flowchart LR
    Q[Question] --> C[classify]
    C -- out of scope --> R[Fixed refusal]
    C -- in scope --> S[get_schema]
    S --> A[agent]
    A -- tool call --> E[execute_sql]
    E -- SQL error, retry left --> A
    E -- success --> T[Result table]
```

1. The UI sends the question to `POST /questions`.
2. **classify.** A classifier model decides whether the whole question can be answered from the sales data. Greetings, general knowledge, coding questions, and mixed questions get a fixed refusal, and the graph stops. If the classifier fails, the question is treated as out of scope.
3. **get_schema.** The graph reads the tables, columns, and foreign keys from `information_schema`, plus the distinct values of every `status` column, and injects all of it into the agent's system prompt.
4. **agent.** The answer model has one tool, `execute_query`, and is told to answer only by calling it with a single `SELECT`. The prompt also holds the business rules, such as how to compute sales value and which order statuses don't count as sales.
5. **execute_sql.** The query is validated and run on a read-only connection. If it fails, the database error goes back to the model, which gets one more attempt to fix it. The agent can make at most two SQL calls per question.
6. The first page of rows goes back to the UI. Further pages come from `GET /results`, which re-runs the same query with a different offset.

The model never sees the query results. The tool only tells it `Query executed.`, and the rows go from the database to the UI without passing through the LLM. That saves tokens, keeps the data away from the model provider, and means the model can't misread or invent numbers when summarizing them.

## Safety

The agent writes SQL that runs against a real database, so there are two independent layers that keep it read-only:

- **Query validation.** Before anything runs, `pgsql-parser` (the real PostgreSQL parser compiled for Node) parses the query. Only a single `SELECT` is accepted. `SELECT ... INTO` and data-modifying statements hidden inside CTEs are rejected by walking the whole syntax tree, not by matching strings.
- **Database permissions.** The query runs as `readonly_user`, a Postgres role that only has `SELECT` on the public schema. Even if a query got past the validator, the database would refuse to write.

## Tools and libraries

**[LangGraph](https://langchain-ai.github.io/langgraphjs/)** (`@langchain/langgraph`) runs the agent. The workflow is an explicit `StateGraph` with four nodes and conditional edges, instead of a prebuilt agent. That makes every step visible and lets the code decide when to retry and when to stop. Tool calls run through LangGraph's `ToolNode`, which also turns SQL errors into messages the model can read.

**[LangChain](https://js.langchain.com/)** (`@langchain/core`) provides the message types, the `tool()` helper that defines `execute_query` with a Zod schema, and structured output for the classifier, so it returns `{ inScope: boolean }` instead of free text.

**[OpenRouter](https://openrouter.ai/)** (`@langchain/openrouter`) serves the models. There are two, both with temperature 0: `ANSWER_MODEL` writes the SQL, and `CLASSIFIER_AGENT_MODEL` only decides whether a question is in scope. Both default to `nvidia/nemotron-3.5-lightning:free` and can be swapped in `.env` without touching the graph.

**[NestJS](https://nestjs.com/)** hosts the API (`POST /questions` and `GET /results`) and wires the agent, models, and database services together through dependency injection.

**[Drizzle](https://orm.drizzle.team/)** defines the schema and migrations, and holds the read-only connection that the agent's queries use.

**[PostgreSQL 18](https://www.postgresql.org/)** runs in Docker with sample tables for categories, customers, products, orders, and order items. An init script creates the read-only role.

**Frontend.** React, Vite, TypeScript, and Tailwind CSS. TanStack Query handles the requests and TanStack Table renders the paginated results. There's a single input with a few example questions, and no chat history: one question, one table.

## Requirements

- Node.js 22+
- Docker

## Setup

Start Postgres:

```bash
docker compose up -d
```

This creates the `app` database and the `readonly_user` role. The init script only runs the first time the volume is created.

Create `api/.env` from the example and set `OPENROUTER_API_KEY`:

```bash
cd api
cp .env.example .env
```

Still in `api/`, apply the schema and load the sample data:

```bash
npm install
npx drizzle-kit migrate
npx tsx --env-file=.env src/database/seed.ts
```

`Dados.xlsx` at the repository root has the same sample data, which is handy for checking the agent's answers by hand.

## Run

API on http://localhost:3000, from `api/`:

```bash
npm run start:dev
```

Frontend on http://localhost:5173, from `frontend/`:

```bash
npm install
npm run dev
```

The Vite dev server proxies `/questions` and `/results` to the API.

## Future work

This is a toy project, so some shortcuts were taken on purpose. These are the next steps:

- **Per-request results.** `ResultsService` currently keeps the last query in memory, shared by everyone using the API. Returning an id for each result and paginating by that id would let several people use the app at the same time.
- **Query timeout.** Setting a `statement_timeout` on the read-only role would stop a very expensive query generated by the model from running for a long time.
- **Evaluation suite.** Answers are checked by hand against `Dados.xlsx` today. A fixed set of questions with expected results would measure how often each model gets them right and catch regressions when the prompt changes.
- **Conversation memory.** Every question starts a fresh graph. Keeping the history per session would allow follow-up questions like "and last month?".
