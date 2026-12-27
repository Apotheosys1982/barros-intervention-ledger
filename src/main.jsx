import { Operations, Procedure } from "./Operations.jsx";
import manifest from "../intelligence/manifest.json";
import baseline from "../data/baseline.json";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Box,
  Layers,
  GitBranch,
  Search,
  X,
  ChevronDown,
  Clock,
  CircleCheck,
  Circle,
  CheckCheck,
  AudioLines,
  Mountain,
  Focus,
  Library,
  FileText,
  Menu,
  Download,
  SlidersHorizontal,
  Check,
  Copy,
  History,
  SquareStack,
  Component,
  Command,
  CalendarDays,
  ExternalLink,
  Feather,
  ClipboardCheck,
} from "lucide-react";
import inventory from "../data/surfaces.json";
import proof from "../verification/surfaces.json";
import rows from "../data/records.json";
import catalog from "../data/catalog.json";
import { unique, filterRows, related } from "./queries.js";
import "./style.css";
const { competencies, studies, standards, edges } = catalog;
const repo = "https://github.com/Apotheosys1982/barros-intervention-ledger";
const all = rows
  .slice()
  .sort((a, b) => b.at.localeCompare(a.at) || b.id.localeCompare(a.id));
const byId = Object.fromEntries(all.map((r) => [r.id, r]));
const projects = unique(all.map((r) => r.project));
const pages = {
  overview: "Overview",
  interventions: "Interventions",
  timeline: "Timeline",
  lineage: "Lineage",
  operations: "Operational intelligence",
  standards: "Standards",
  competencies: "Competencies",
  evidence: "Evidence",
  studies: "Case studies",
};
const registry = ["operations", "standards", "competencies", "evidence"];
const short = (k, v) => "#interventions?" + new URLSearchParams({ [k]: v });
const urlFor = (r) => "#record/" + r.id;
function Logo() {
  return (
    <a href="#overview" className="brand" aria-label="BARROS overview">
      <svg aria-hidden="true" viewBox="0 0 64 51">
        <path
          fill="currentColor"
          d="M2 21 24 6H62L40 21ZM2 33 17 23H41L48 18H62L40 33ZM2 45 17 35H41L48 30H62L40 45Z"
        />
      </svg>
      BARROS
    </a>
  );
}
function Github() {
  return (
    <a
      href={repo}
      className="git"
      aria-label="GitHub repository"
      target="_blank"
      rel="noreferrer"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .7a11.6 11.6 0 0 0-3.7 22.6c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.4 3.2 1.2a11 11 0 0 1 5.8 0C17 4.8 18 5.2 18 5.2c.7 1.6.3 2.8.2 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7Z" />
      </svg>
    </a>
  );
}
function Header({ page, onSearch }) {
  const [open, set] = useState("");
  const nav = useRef();
  useEffect(() => {
    function close(e) {
      if (e.key === "Escape" || !nav.current.contains(e.target)) set("");
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  function item(k) {
    return (
      <a key={k} aria-current={page === k ? "page" : undefined} href={"#" + k}>
        {pages[k]}
      </a>
    );
  }
  return (
    <header
      ref={nav}
      onClick={(e) => {
        if (e.target.closest("a")) set("");
      }}
    >
      <div className="shell top">
        <Logo />
        <nav className="wide">
          {["overview", "interventions", "timeline", "lineage"].map(item)}
          <div className="dropdown">
            <button
              className={registry.includes(page) ? "active" : ""}
              aria-expanded={open === "reg"}
              onClick={() => set(open ? "" : "reg")}
            >
              Registry <ChevronDown size={16} />
            </button>
            {open === "reg" && <div className="fly">{registry.map(item)}</div>}
          </div>
          {item("studies")}
        </nav>
        <div className="tools">
          <button
            aria-label="Search ledger"
            onClick={() => {
              set("");
              onSearch();
            }}
          >
            <Search />
            <span className="shortcut">
              <Command size={15} /> K
            </span>
          </button>
          <input
            type="checkbox"
            role="switch"
            class="sf-mode"
            title="Toggle color theme"
            aria-label="Alternate color theme"
          />
          <Github />
          <button
            aria-label="Menu"
            className="mobile"
            aria-expanded={open === "mobile"}
            onClick={() => set(open ? "" : "mobile")}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open === "mobile" && (
        <nav className="mobileMenu">{Object.keys(pages).map(item)}</nav>
      )}
    </header>
  );
}
function Mark({ p }) {
  const Icon =
    {
      Fieldnote: BookOpen,
      VoiceForge: AudioLines,
      ALPINE: Mountain,
      MotionForge: Focus,
      CognitionForge: Box,
      ClaimsForge: ClipboardCheck,
      InkForge: Feather,
      MeshForge: Component,
    }[p] || SquareStack;
  return <Icon className="mark" strokeWidth={1.65} />;
}
function Evidence({ r }) {
  const Icon = {
    Accepted: CheckCheck,
    Verified: CircleCheck,
    Documented: Circle,
    Corroborated: ClipboardCheck,
  }[r.status];
  return (
    <span className={"evidence " + r.status}>
      <Icon />
      {r.status}
    </span>
  );
}
function List({ list, proof = false }) {
  return (
    <div className="list">
      <div className="row headings">
        <span>Date</span>
        <span>Project</span>
        <span>{proof ? "Source record" : "Intervention"}</span>
        <span>Evidence</span>
      </div>
      {list.map((r) => (
        <a className="row" key={r.id} href={urlFor(r)}>
          <time>{r.at.slice(0, 10)}</time>
          <span className="project">
            <Mark p={r.project} />
            {r.project}
          </span>
          <span className="issue">
            {r.title}
            {proof && <small>{r.source}</small>}
          </span>
          <Evidence r={r} />
          <ArrowUpRight className="out" />
        </a>
      ))}
    </div>
  );
}
function Section({ title, link, label = "View all" }) {
  return (
    <div className="sect">
      <h2>{title}</h2>
      {link && (
        <a href={link}>
          {label} <ArrowRight />
        </a>
      )}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            Engineering
            <br />
            Intervention <em>Ledger</em>
          </h1>
          <p>
            A record of John P. Barros III’s technical decisions, corrective
            actions, and engineering standards across BARROS projects.
          </p>
          <div className="actions">
            <a className="btn" href="#interventions">
              Explore interventions <ArrowRight />
            </a>
            <a href="#timeline">
              <Clock /> View timeline
            </a>
          </div>
        </div>
        <img
          className="scene"
          fetchPriority="high"
          src="/terrain.png"
          width="1820"
          height="1180"
          alt="An isometric wireframe landscape over two technical drawing layers"
        />
      </section>
      <a className="inherit-feature" href="#study/7">
        <div>
          <small>Flagship case study &nbsp; / &nbsp; EIL-134</small>
          <h2>When a demonstration is mistaken for the capability</h2>
          <p>How a second house exposed a break in rendering inheritance.</p>
        </div>
        <strong>
          Critical · Open <ArrowRight />
        </strong>
      </a>
      <div className="metrics">
        {[
          [Layers, all.length, "Interventions", "interventions"],
          [Box, projects.length, "Projects", "projects"],
          [GitBranch, edges.length, "Lineage links", "lineage"],
          [BookOpen, standards.length, "Standards", "standards"],
        ].map(([Icon, count, name, link]) => (
          <a href={"#" + link} key={link}>
            <Icon strokeWidth={1.5} />
            <div>
              <strong>{count}</strong>
              {name}
            </div>
          </a>
        ))}
      </div>
      <Section title="Recent interventions" link="#interventions" />
      <List list={all.slice(0, 5)} />
      <a href="#operations" className="opentry">
        <div>
          <small>Operational intelligence</small>
          <h2>Diagnose a recurring problem</h2>
          <p>
            Search {manifest.items.length} procedures by symptom and follow each
            one back to the evidence.
          </p>
        </div>
        <ArrowRight />
      </a>
      <Section title="Case studies" link="#studies" />
      <StudyList />
      <div className="note">
        <History />
        <div>
          <h3>The original review</h3>
          <p>
            December 17–24, 2026 · {baseline.directOrRepeated} direct or
            repeated interventions and {baseline.review}
            design or quality reviews. The expanded ledger also includes earlier
            work orders and technical decisions.
          </p>
          <a href={short("baseline", "1")}>
            Read the original {baseline.directOrRepeated + baseline.review}{" "}
            records <ArrowRight />
          </a>
        </div>
      </div>
    </>
  );
}
function Intro({ title, children }) {
  return (
    <div className="intro">
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
function SearchBox({ value, update, focus = false }) {
  return (
    <label className="search">
      <Search />
      <input
        type="search"
        autoFocus={focus}
        placeholder="Search records"
        aria-label="Search records"
        value={value || ""}
        onChange={(e) => update(e.target.value)}
      />
    </label>
  );
}
function Popup({ close }) {
  const [value, set] = useState(""),
    ref = useRef();
  useEffect(() => {
    let el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  let list = filterRows(all, { q: value }).slice(0, 6);
  return (
    <dialog
      aria-label="Search the ledger"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            location.hash = short("q", value);
            close();
          }}
        >
          <SearchBox value={value} update={set} focus />
          <button aria-label="Close search" type="button" onClick={close}>
            <X />
          </button>
        </form>
        <small>{value ? "Matching records" : "Recent interventions"}</small>
        {list.map((r) => (
          <a href={urlFor(r)} onClick={close} key={r.id}>
            <Mark p={r.project} />
            <span>
              {r.title}
              <small>
                {r.project} · {r.id}
              </small>
            </span>
            <ArrowUpRight />
          </a>
        ))}
        {!list.length && (
          <p>No matching records. Try a project or a shorter phrase.</p>
        )}
        <a className="see" onClick={close} href={short("q", value)}>
          Open explorer <ArrowRight />
        </a>
      </div>
    </dialog>
  );
}
function download(list) {
  const file = URL.createObjectURL(
    new Blob([JSON.stringify(list, null, 2)], { type: "application/json" }),
  );
  let a = document.createElement("a");
  a.href = file;
  a.download = "barros-ledger.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(file), 500);
}
function Explorer({ params, proof }) {
  const [filters, set] = useState(params),
    [show, toggle] = useState(false);
  const list = filterRows(all, filters);
  function update(k, v) {
    let next = k ? { ...filters, [k]: v } : {};
    if (!v) delete next[k];
    set(next);
    history.replaceState(
      null,
      "",
      location.hash.split("?")[0] + "?" + new URLSearchParams(next),
    );
  }
  return (
    <>
      <Intro title={proof ? "Evidence explorer" : "Interventions"}>
        {proof
          ? "Inspect source summaries and verification limits. Public links point to supporting artifacts or project context."
          : "Search the decisions, corrections and review findings. Open a record to follow the evidence."}
      </Intro>
      {proof && (
        <details>
          <summary>How to read the evidence</summary>
          <p>
            Documented means a dated operator message or retrospective survives.
            Corroborated adds a second artifact. Verified means a specific check
            is recorded. Accepted requires explicit operator confirmation for
            the cited behavior.
          </p>
          <p>
            EPUB.py has a local exporter with XHTML, navigation and package
            generation. No dated corrective direction was established. OmniWatch
            and any direct link from prior work experience to ClaimsForge remain
            outside this register. WebMem and WebNEM retain the names used in
            their respective messages.
          </p>
          <a href={repo + "/blob/main/docs/SOURCES.md"}>
            Source guide <ExternalLink />
          </a>
        </details>
      )}
      <div className="searchbar">
        <SearchBox value={filters.q} update={(v) => update("q", v)} />
        <button
          className="filter"
          aria-expanded={show}
          onClick={() => toggle(!show)}
        >
          <SlidersHorizontal /> Filters
        </button>
        <button
          aria-label="Export matching records"
          disabled={!list.length}
          onClick={() => download(list)}
        >
          <Download />
          <span>Export JSON</span>
        </button>
      </div>
      <div className={"filters " + (show ? "show" : "")}>
        {[
          ["project", "Project", projects],
          ["category", "Category"],
          ["status", "Evidence"],
          ["skill", "Competency", competencies],
          ["outcome", "Outcome"],
          ["standard", "Standard", standards.map((s) => s[0])],
        ].map(([k, label, options]) => (
          <label key={k}>
            {label}
            <select
              value={filters[k] || ""}
              onChange={(e) => update(k, e.target.value)}
            >
              <option value="">All</option>
              {(options || unique(all.map((r) => r[k]))).map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
        {["from", "to"].map((k) => (
          <label key={k}>
            {k === "from" ? "From" : "Through"}
            <input
              className={filters[k] ? "" : "emptydate"}
              type="date"
              value={filters[k] || ""}
              onChange={(e) => update(k, e.target.value)}
            />
          </label>
        ))}
      </div>
      <div className="count">
        <span role="status">
          {list.length} of {all.length} records
        </span>
        {Object.keys(filters).length > 0 && (
          <button onClick={() => update()}>
            Clear all <X size={16} />
          </button>
        )}
      </div>
      <div className="selected">
        {Object.entries(filters)
          .filter(([k, v]) => v && k !== "q")
          .map(([k, v]) => (
            <button key={k} onClick={() => update(k, "")}>
              {k === "baseline" ? "Original review" : k + " · " + v}
              <X size={14} />
            </button>
          ))}
      </div>
      {list.length ? (
        <List list={list} proof={proof} />
      ) : (
        <p>No records match. Try a wider date range or clear your filters.</p>
      )}
    </>
  );
}

function Back() {
  return (
    <button
      className="back"
      onClick={() =>
        history.state?.inside
          ? history.back()
          : (location.hash = "interventions")
      }
    >
      <ArrowLeft /> {history.state?.inside ? "Back" : "All interventions"}
    </button>
  );
}
function Record({ r }) {
  const [copied, set] = useState(false);
  if (!r) return <Missing />;
  const std = standards.find((s) => s[0] === r.standard),
    links = edges.filter(([a, b]) => [a, b].includes(r.id)),
    more = related(all, r, edges);
  return (
    <>
      <Back />
      <div className="split">
        <article>
          <div className="project">
            <Mark p={r.project} />
            {r.project} <small>{r.id}</small>
          </div>
          <h1>{r.title}</h1>
          {[
            "Initial observation",
            "John’s direction",
            "Technical reasoning",
            "Recorded outcome",
          ].map((label, i) => (
            <section key={i}>
              <h3>{label}</h3>
              <p>{[r.issue, r.decision, r.reasoning, r.result][i]}</p>
              {i === 2 && <small>Editorial interpretation</small>}
            </section>
          ))}
          <section>
            <h3>Regression check</h3>
            <p>{std[2]}</p>
            <a href={short("standard", r.standard)}>
              {r.standard} <ArrowRight />
            </a>
          </section>
        </article>
        <aside>
          <Evidence r={r} />
          <p>
            {r.at.slice(0, 10)}
            {r.at.includes("T") ? " · " + r.at.slice(11, 16) + " Pacific" : ""}
          </p>
          <small>
            {r.category} · {r.type} · {r.outcome}
          </small>
          <hr />
          <h3>Source evidence</h3>
          <p>{r.source}</p>
          {r.observation && <p className="observed">{r.observation}</p>}
          <small>
            {r.type === "Historical"
              ? "Dated work order or operator message"
              : r.type === "Decision"
                ? "Operator decision and engineering review"
                : "December 17–24 retrospective"}{" "}
            ·{" "}
            {r.id === "EIL-066"
              ? "Quoted exchange from the screen. Remaining text paraphrased."
              : r.id === "EIL-093"
                ? "Requested label quoted. Other text paraphrased."
                : "Public summary. Private records withheld."}
          </small>
          {r.checkpoint && <p>Checkpoint · {r.checkpoint}</p>}
          {r.url && (
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.url.includes("/EI-REC-001/")
                ? "Rebuild receipt"
                : r.url.endsWith("/service-lifecycle.json")
                  ? "Service check receipt"
                  : "Project context"}{" "}
              <ExternalLink />
            </a>
          )}
          <a href={repo + "/blob/main/docs/SOURCES.md"}>
            Evidence guide <ExternalLink />
          </a>
          <hr />
          {studies.map(([title, , ids], i) =>
            ids.includes(r.id) ? (
              <a key={title} href={"#study/" + (i + 1)}>
                Case study · {title} <ArrowRight />
              </a>
            ) : null,
          )}
          {inventory.surfaces.some((s) => s.record === r.id) && (
            <a href="/coverage.json" download>
              Browser receipt <Download />
            </a>
          )}
          <h3>Related procedures</h3>
          {r.historicalOnly && <p>{r.historicalOnly}</p>}
          {manifest.items
            .filter((x) => x.origins.includes(r.id))
            .map((x) => (
              <a key={x.id} href={"#procedure/" + x.id}>
                {x.name} ↗
              </a>
            ))}
          <hr />
          <h3>Competencies</h3>
          {r.competencies.map((c) => (
            <a key={c} href={short("skill", c)}>
              {c} <ArrowRight />
            </a>
          ))}
          <button
            className="copy"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                set(true);
              } catch {
                window.prompt("Copy link", location.href);
              }
            }}
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Link copied" : "Copy record link"}
          </button>
        </aside>
      </div>
      {links.length > 0 && (
        <>
          <Section title="Architectural connections" link="#lineage" />
          {links.map(([a, b, type, t, s]) => (
            <a
              className="connection"
              href={"#record/" + (a === r.id ? b : a)}
              key={a + b}
            >
              <small>
                {type} · {a} → {b}
              </small>
              <h3>{t}</h3>
              <p>{s}</p>
            </a>
          ))}
        </>
      )}
      {more.length > 0 && (
        <>
          <Section title="Related interventions" />
          <List list={more.map((id) => byId[id])} />
        </>
      )}
    </>
  );
}
function Timeline() {
  const months = unique(all.map((r) => r.at.slice(0, 7)));
  return (
    <>
      <Intro title="Engineering timeline">
        Dated interventions in Pacific time. Gaps indicate periods without a
        sourced entry in this edition.
      </Intro>
      <div className="months">
        {months.map((m) => {
          let records = all.filter((r) => r.at.startsWith(m)).reverse();
          return (
            <section key={m}>
              <div>
                <h2>
                  {new Date(m + "-01T12:00:00").toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </h2>
                <a href={short("month", m)}>
                  {records.length} records <ArrowRight />
                </a>
              </div>
              <div className="spine">
                {records.map((r) => (
                  <a key={r.id} href={urlFor(r)}>
                    <small>
                      {r.at.slice(5, 10)} · {r.project}
                    </small>
                    {r.title}
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
function Directory({ mode }) {
  let skill = mode === "competencies",
    proj = mode === "projects",
    key = proj ? "project" : skill ? "skill" : "standard",
    items = proj ? projects : skill ? competencies : standards.map((x) => x[0]);
  return (
    <>
      <Intro
        title={
          proj
            ? "Project index"
            : skill
              ? "Competency matrix"
              : "Engineering standards"
        }
      >
        {proj
          ? "Explore projects, experiments and shared workstreams by name."
          : skill
            ? all.reduce((n, x) => n + x.competencies.length, 0) +
              " record-to-competency links. Counts show documented examples, without ranking people or skills. Select a skill to inspect the supporting decisions."
            : "Each standard connects a recurring decision to a repeatable check. These are editorial summaries of the practices behind the record."}
      </Intro>
      {skill && (
        <div className="key">
          {["Verified", "Accepted", "Corroborated", "Documented"].map((s) => (
            <span key={s} className={s}>
              {s}
            </span>
          ))}
        </div>
      )}
      <div className="directory">
        {items.map((s, i) => {
          const list = filterRows(all, { [key]: s });
          return (
            <a href={short(key, s)} key={s}>
              <span>
                {proj ? <Mark p={s} /> : String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{s}</h3>
                {skill ? (
                  <div
                    className="bars"
                    aria-label={"Counts by evidence for " + s}
                  >
                    {["Verified", "Accepted", "Corroborated", "Documented"].map(
                      (t) => {
                        let n = list.filter((r) => r.status === t).length;
                        return n ? (
                          <span
                            key={t}
                            aria-label={n + " " + t}
                            title={n + " " + t}
                            className={t}
                            style={{ width: (100 * n) / list.length + "%" }}
                          >
                            {n}
                          </span>
                        ) : null;
                      },
                    )}
                  </div>
                ) : (
                  !proj && <p>{standards[i][1]}</p>
                )}
              </div>
              <small>
                {list.length} {list.length === 1 ? "record" : "records"}
              </small>
              <ArrowUpRight />
            </a>
          );
        })}
      </div>
      {skill && (
        <p className="legend">
          Stack order by evidence · Verified / Accepted / Corroborated /
          Documented. Empty groups are omitted.
        </p>
      )}
    </>
  );
}
function Lineage() {
  let [filter, change] = useState("");
  return (
    <>
      <Intro title="Architectural lineage">
        Follow decisions across projects. A documented link follows an explicit
        instruction, a dependency identifies a package relationship, and an
        interpretation suggests a connection.
      </Intro>
      <div className="tabs">
        {["", "Dependency", "Documented", "Interpretation"].map((t) => (
          <button key={t} aria-pressed={t === filter} onClick={() => change(t)}>
            {t || "All links"}
          </button>
        ))}
      </div>
      {edges
        .filter((e) => !filter || e[2] === filter)
        .sort((a, b) => a[2].localeCompare(b[2]))
        .map(([a, b, k, title, summary]) => (
          <div key={a + b} className="edge">
            <div>
              <a href={"#record/" + a}>
                {byId[a].project} <small>{a}</small>
              </a>
              <ArrowRight />
              <a href={"#record/" + b}>
                {byId[b].project} <small>{b}</small>
              </a>
            </div>
            <div>
              <small>{k}</small>
              <h3>{title}</h3>
              <p>{summary}</p>
            </div>
          </div>
        ))}
    </>
  );
}
function Coverage() {
  const date = new Date(proof.at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  });
  return (
    <section className="coverage" aria-label="Public workspace checks">
      <small>Deployment review · {date}</small>
      <h2>
        {inventory.surfaces.length} workspaces on{" "}
        {new Set(inventory.surfaces.map((s) => s.site)).size} sites
      </h2>
      <p>
        Private access is suspended. Each public entry was checked separately in
        Chrome at {inventory.widths.join(" and ")} px. Select a product to read
        the decision.
      </p>
      {inventory.surfaces.map((s) => (
        <a className="surface" key={s.id} href={"#record/" + s.record}>
          <span>
            <strong>{s.product}</strong>
            <small>{s.site}.netlify.app</small>
          </span>
          <span>
            {s.enter && <>{s.enter} → </>}
            {s.landmark}
          </span>
          <span>
            Disabled <ArrowUpRight />
          </span>
        </a>
      ))}
      <div>
        <a href="#procedure/product-coverage">
          Testing procedure <ArrowRight />
        </a>
        <a href="/coverage.json" download>
          Browser receipt <Download />
        </a>
      </div>
    </section>
  );
}
function StudyList() {
  return (
    <div className="studies">
      {[...studies]
        .sort(
          (a, b) =>
            Number(b[2].includes("EIL-134")) - Number(a[2].includes("EIL-134")),
        )
        .map(([title, p, ids]) => (
          <a
            key={p}
            href={"#study/" + (studies.findIndex((s) => s[0] === title) + 1)}
          >
            <small>0{studies.findIndex((s) => s[0] === title) + 1}</small>
            <span>{p}</span>
            <h3>{title}</h3>
            <ArrowUpRight />
          </a>
        ))}
    </div>
  );
}
function Study({ index }) {
  const data = studies[index - 1];
  if (!data) return <Missing />;
  const [title, p, ids, ...story] = data;
  return (
    <>
      <a className="back" href="#studies">
        <ArrowLeft /> Case studies
      </a>
      <article className="story">
        <small>{p}</small>
        <h1>{title}</h1>
        {ids.includes("EIL-134") && (
          <div className="lineage-chain">
            <a href="#record/EIL-133">
              <small>01 · Incident</small>Residence 001
            </a>
            <a href="#record/EIL-134">
              <small>02 · Decision</small>One shared engine
            </a>
            <a href="#procedure/architectural-inheritance">
              <small>03 · Prevention</small>Test both consumers
            </a>
          </div>
        )}
        {story.map((s, i) => (
          <section key={s}>
            <h3>
              {ids.includes("EIL-134")
                ? [
                    "The architectural objective",
                    "The deviation and executive review",
                    "Why the earlier checks missed it",
                    "What remains open",
                  ][i]
                : [
                    "What surfaced",
                    "John’s decision",
                    "Engineering response",
                    "Evidence and limits",
                  ][i]}
            </h3>
            <p>{s}</p>
          </section>
        ))}
      </article>
      {ids.includes("EIL-134") && (
        <article className="story caseproof">
          <section>
            <h3>Cumulative Architectural Inheritance</h3>
            <p>
              The production capability is the deliverable. A demonstration is
              one place to test it. Run a second consumer with unfamiliar
              content, then change the engine’s response in a controlled trial.
              If the output ignores the change, stop the release.
            </p>
            <p>
              <a href="https://github.com/Apotheosys1982/barros-intervention-ledger/blob/v1.4.1/docs/INHERITANCE.md">
                Read the acceptance contract ↗
              </a>{" "}
              · <a href={byId["EIL-134"].url}>Inspect the Spatial report ↗</a>
              {" "}· <a href="#record/EIL-135">Delivery regression · EIL-135</a>
            </p>
          </section>
          <section>
            <h3>How prior decisions connect</h3>
            {edges
              .filter((e) => e[1] === "EIL-134")
              .map(([id, , , label, text]) => (
                <p key={id}>
                  <a href={"#record/" + id}>
                    {id} · {label}
                  </a>
                  <br />
                  {text}
                </p>
              ))}
          </section>
        </article>
      )}
      {ids.includes(inventory.directive) && <Coverage />}
      <Section title="Supporting records" />
      <List list={ids.map((n) => byId[n])} />
    </>
  );
}
function Missing() {
  return (
    <>
      <Intro title="Record unavailable">
        This link does not match a published entry.
      </Intro>
      <a href="#interventions">
        Explore interventions <ArrowRight />
      </a>
    </>
  );
}
function App() {
  const [hash, go] = useState(location.hash),
    [modal, set] = useState(false);
  const [path, q] = (hash.slice(1) || "overview").split("?"),
    [page, id] = path.split("/");
  useEffect(() => {
    function onHash(e) {
      if (e.newURL === location.href && !history.state)
        history.replaceState(
          {
            inside: !!e.oldURL,
            fromOperations: new URL(e.oldURL).hash.startsWith("#operations"),
          },
          "",
          location.href,
        );
      go(location.hash);
      set(false);
      window.scrollTo(0, 0);
      document.querySelector("main")?.focus({ preventScroll: true });
    }
    function key(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        set(true);
      }
    }
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    document.title =
      (page === "overview"
        ? "Engineering Intervention Ledger"
        : byId[id]?.title ||
          manifest.items.find((x) => x.id === id)?.name ||
          pages[page] ||
          "Intervention Ledger") + " · BARROS";
  }, [hash]);
  const procedure = manifest.items.find((x) => x.id === id);
  let views = {
    operations: <Operations key={hash} params={new URLSearchParams(q)} />,
    procedure: procedure ? (
      <Procedure entry={procedure} repo={repo} byId={byId} />
    ) : (
      <Missing />
    ),

    overview: <Home />,
    record: <Record key={id} r={byId[id]} />,
    interventions: (
      <Explorer
        key={hash}
        params={Object.fromEntries(
          [...new URLSearchParams(q)].filter(
            ([k, v]) =>
              v &&
              [
                "q",
                "project",
                "category",
                "status",
                "standard",
                "outcome",
                "skill",
                "from",
                "to",
                "baseline",
                "month",
              ].includes(k),
          ),
        )}
      />
    ),
    timeline: <Timeline />,
    lineage: <Lineage />,
    evidence: (
      <Explorer
        proof
        key={hash}
        params={Object.fromEntries(
          [...new URLSearchParams(q)].filter(
            ([k, v]) =>
              v &&
              [
                "q",
                "project",
                "category",
                "status",
                "standard",
                "outcome",
                "skill",
                "from",
                "to",
                "baseline",
                "month",
              ].includes(k),
          ),
        )}
      />
    ),
    studies: (
      <>
        <Intro title="Case studies">
          Follow the original observation through John’s decision, the
          implementation and the limits of the verification.
        </Intro>
        <StudyList />
      </>
    ),
    study: <Study index={id} />,
  };
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main").focus();
        }}
      >
        Skip to content
      </a>
      <Header
        page={
          page === "procedure"
            ? "operations"
            : page === "record"
              ? "interventions"
              : page === "study"
                ? "studies"
                : page
        }
        onSearch={() => set(true)}
      />
      <main id="content" tabIndex={-1} className="shell">
        {["standards", "competencies", "projects"].includes(page) ? (
          <Directory mode={page} />
        ) : Object.hasOwn(views, page) ? (
          views[page]
        ) : (
          <Missing />
        )}
      </main>
      <footer className="shell">
        <Logo />
        <a href="#evidence">Evidence guide</a>
        <a href={repo + "/releases/tag/v" + manifest.version}>
          v{manifest.version} <ExternalLink />
        </a>
        <a href="/records.json" download>
          Dataset <Download />
        </a>
      </footer>
      {modal && <Popup close={() => set(false)} />}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
