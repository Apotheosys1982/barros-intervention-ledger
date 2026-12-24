import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ArrowLeft,
  Download,
} from "lucide-react";
import { retrieve } from "./retrieve.js";
import manifest from "../intelligence/manifest.json";
const { items, policies, indexes } = manifest;
export function Operations({ params }) {
  const [q, setQuery] = useState(params.get("q") || "");
  const [project, setProject] = useState(params.get("project") || "");
  function update(query, scope) {
    setQuery(query);
    setProject(scope);
    const args = new URLSearchParams();
    if (query) args.set("q", query);
    if (scope) args.set("project", scope);
    history.replaceState(
      null,
      "",
      "#operations" + (args.size ? "?" + args : ""),
    );
  }
  const results = retrieve(items, q, project);
  return (
    <>
      <div className="intro">
        <h1>Operational intelligence</h1>
        <p>
          Describe what went wrong. Compare the symptoms with earlier
          interventions, then check whether the same correction fits your
          project.
        </p>
      </div>
      <div className="opfilter">
        <label className="search">
          <Search />
          <input
            aria-label="Describe a problem"
            type="search"
            value={q}
            onChange={(e) => update(e.target.value, project)}
            placeholder="Try “keyboard covers input”"
          />
        </label>
        <select
          aria-label="Filter procedures by project"
          value={project}
          onChange={(e) => update(q, e.target.value)}
        >
          <option value="">All projects</option>
          {Object.keys(indexes.project).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <div className="opcount">
        <span role="status">
          {results.length} of {items.length} procedures ·{" "}
          {Object.keys(indexes.skill).length} skills · {policies.length}{" "}
          policies
        </span>
        {q || project ? (
          <button onClick={() => update("", "")}>Clear filters</button>
        ) : (
          <a href="/intelligence/manifest.json" download>
            Registry <Download size={16} />
          </a>
        )}
      </div>
      {!results.length && (
        <p>No matching procedure. Try a shorter symptom or another project.</p>
      )}
      <div className="oplist">
        {results.map(({ item: x }) => (
          <a key={x.id} href={"#procedure/" + x.id}>
            <div>
              <small>{x.policies.join(" · ")}</small>
              <h3>{x.name}</h3>
              <p>{x.symptoms.join(" · ")}</p>
            </div>
            <span>
              {x.origins.length} {x.origins.length === 1 ? "record" : "records"}{" "}
              <ArrowUpRight />
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
export function Procedure({ entry: x, byId, repo }) {
  const recordLink = (id) => "#record/" + id;
  return (
    <>
      <a
        className="back"
        href="#operations"
        onClick={(e) => {
          if (!e.metaKey && !e.ctrlKey && history.state?.fromOperations) {
            e.preventDefault();
            history.back();
          }
        }}
      >
        <ArrowLeft /> Procedures
      </a>
      <div className="split opdetail">
        <article>
          <small>
            {x.policies.join(" · ")} · v{x.version}
          </small>
          <h1>{x.name}</h1>
          {[
            ["When to use it", x.applies + " " + x.avoid],
            ["Possible cause", x.cause],
            ["Evidence to collect", x.evidence + "."],
            ["Diagnose", x.diagnose],
            ["Correct", x.correct],
            ["Verify", x.verify],
          ].map(([k, v]) => (
            <section key={k}>
              <h3>{k}</h3>
              <p>{v}</p>
            </section>
          ))}
          <section>
            <h3>Prevention</h3>
            {policies
              .filter((p) => x.policyIds.includes(p.id))
              .map((p) => (
                <p key={p.id}>
                  {p.rule} {p.regression}
                </p>
              ))}
          </section>
          <section>
            <h3>Supporting interventions</h3>
            {x.origins.map((id) => (
              <a className="opref" key={id} href={recordLink(id)}>
                <small>
                  {id} · {byId[id].project} · {byId[id].status}
                </small>
                {byId[id].title} ↗
              </a>
            ))}
          </section>
        </article>
        <aside>
          <h3>Agent skill</h3>
          <a href={repo + "/blob/v" + manifest.version + "/" + x.skill}>
            eil-{x.id} <ArrowUpRight size={18} />
          </a>
          <p>
            {x.qualification === "fixture-tested"
              ? "An independent agent used this procedure on an isolated fixture."
              : "Proposed procedure. Check it against the current implementation before use."}
          </p>
          {x.qualification === "fixture-tested" && (
            <a
              href={
                repo +
                "/blob/v" +
                manifest.version +
                "/verification/experiment.json"
              }
            >
              Trial results <ArrowUpRight size={18} />
            </a>
          )}
          <hr />
          <h3>Symptoms</h3>
          <p>{x.symptoms.join(" · ")}</p>
          <hr />
          <h3>Receipt checks</h3>
          {x.checks.map((c) => (
            <p key={c}>— {c}</p>
          ))}
          <hr />
          <a href={repo + "/blob/v" + manifest.version + "/CONTRACT.md"}>
            Agent instructions <ArrowRight size={18} />
          </a>
        </aside>
      </div>
    </>
  );
}
