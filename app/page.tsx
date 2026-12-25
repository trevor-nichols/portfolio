import { Phrase, Picture, PictureProvider } from "@/components/picture";

const github = "https://github.com/trevor-nichols";
const linkedin = "https://linkedin.com/in/trevor-nichols-cpa";

const skills = [
  ["Human data", "Evals, rubrics, guidelines, golden answers, synthetic data"],
  ["Models", "Training from scratch, fine-tuning, benchmarks, retrieval"],
  ["Agents", "Tool calling, MCP, agent SDKs, guardrails, human in the loop"],
  ["Software", "Python, TypeScript, SQL, Rust, Next.js, FastAPI, Postgres"],
];

const elsewhere = [
  ["GitHub", github],
  ["Hugging Face", "https://huggingface.co/trevor-nichols"],
  ["LinkedIn", linkedin],
  ["Email", "mailto:t.nichols@agen-ai.com"],
];

export default function Home() {
  return (
    <main>
      <PictureProvider>
        <Picture />

        <h1>Trevor Nichols</h1>
        <p>
          I make the data AI models learn from, the evals that test them, and
          the systems that produce both.
        </p>
        <p>
          I work in human data at SpaceXSI (formerly xAI). I’ve published how I{" "}
          <Phrase
            id="rubrics"
            href={`${github}/myskills/tree/main/skills/evals/eval-rubrics`}
          >
            write rubrics
          </Phrase>{" "}
          and how I{" "}
          <Phrase
            id="design"
            href={`${github}/myskills/tree/main/skills/evals/cascaded-eval-design`}
          >
            design evals
          </Phrase>{" "}
          where each decision depends on the last. I’m also building{" "}
          <Phrase id="bots">Battle Bots</Phrase>, which runs coding agents side
          by side on the same task so you can grade each one.
        </p>
        <p>
          I trained{" "}
          <Phrase
            id="atlas"
            href="https://huggingface.co/spaces/trevor-nichols/atlas-sprite-studio"
          >
            an image model
          </Phrase>{" "}
          from scratch, and generated and screened{" "}
          <Phrase
            id="data"
            href={`${github}/atlas-sprites/blob/main/docs/training.md`}
          >
            over a million training pairs
          </Phrase>{" "}
          to teach it. It drew the picture above.
        </p>
        <p>
          I build tools for agents too. One runs{" "}
          <Phrase id="sdk" href={`${github}/agenai-agent-sdk`}>
            five coding agents
          </Phrase>{" "}
          through one interface, one{" "}
          <Phrase id="rules" href={`${github}/agentrules-architect`}>
            writes their rulebook
          </Phrase>
          , and one lets them{" "}
          <Phrase id="tv" href={`${github}/appletv-mcp`}>
            use an Apple TV
          </Phrase>
          . My company,{" "}
          <Phrase id="agenai" href="https://agen-ai.com">
            AgenAI
          </Phrase>
          , builds agents for businesses.
        </p>
        <p>
          Before this I was{" "}
          <Phrase id="work" href={linkedin}>
            an auditor at Deloitte and a manager at Embark
          </Phrase>
          . I’m still a CPA, and I still check the math.
        </p>
      </PictureProvider>

      <dl>
        {skills.map(([name, list]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{list}</dd>
          </div>
        ))}
      </dl>

      <nav aria-label="Elsewhere">
        {elsewhere.map(([name, href]) => (
          <a key={name} href={href}>
            {name}
          </a>
        ))}
      </nav>
    </main>
  );
}
