import { Phrase, Picture, PictureProvider } from "@/components/picture";

const github = "https://github.com/trevor-nichols";

const elsewhere = [
  ["GitHub", github],
  ["Hugging Face", "https://huggingface.co/trevor-nichols"],
  ["LinkedIn", "https://www.linkedin.com/in/trevor-nichols-cpa/"],
  ["Email", "mailto:t.nichols@agen-ai.com"],
];

export default function Home() {
  return (
    <main>
      <PictureProvider>
        <header>
          <h1>Trevor Nichols</h1>
          <Picture />
        </header>

        <div className="intro">
          <p>
            I’m Trevor, a CPA turned software engineer. I work in human data at
            SpaceXSI (formerly xAI) and build AI agents for businesses through{" "}
            <Phrase id="agenai" href="https://agen-ai.com">
              AgenAI
            </Phrase>
            , the company I founded.
          </p>
          <p>
            I think some of the biggest gains in AI will come from knowing what
            to teach models next. I build tools that help experts turn everyday
            judgment calls into training data and evaluations.
          </p>
        </div>

        <section aria-labelledby="work-heading">
          <h2 id="work-heading">Projects &amp; notes</h2>
          <ul>
            <li>
              <Phrase
                id="atlas"
                href="https://huggingface.co/spaces/trevor-nichols/atlas-sprite-studio"
              >
                Atlas
              </Phrase>
              <span className="description">
                I trained this model from scratch. It drew the sprite above.
              </span>
            </li>
            <li>
              <Phrase id="design" href={`${github}/myskills/tree/main/skills/evals`}>
                AI evaluations
              </Phrase>
              <span className="description">
                How I design tasks and write scoring rubrics.
              </span>
            </li>
            <li>
              <span className="project-name">Battle Bots</span>
              <span className="description">
                Compares coding agents on the same task.{" "}
                <span className="status">In progress.</span>
              </span>
            </li>
            <li>
              <Phrase id="sdk" href={`${github}/agenai-agent-sdk`}>
                AgenAI Agent SDK
              </Phrase>
              <span className="description">
                One TypeScript interface for five coding agents.
              </span>
            </li>
            <li>
              <Phrase id="tv" href={`${github}/appletv-mcp`}>
                Apple TV MCP
              </Phrase>
              <span className="description">
                Lets an AI agent see and control your Apple TV.
              </span>
            </li>
          </ul>
        </section>
      </PictureProvider>

      <footer>
        <nav aria-label="Find me elsewhere">
          {elsewhere.map(([name, href]) => (
            <a key={name} href={href}>{name}</a>
          ))}
        </nav>
      </footer>
    </main>
  );
}
