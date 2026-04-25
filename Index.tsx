import { useEffect, useState } from "react";
import {
  Activity, Award, Briefcase, Cpu, Download, Eye, FileSearch, Fingerprint,
  Globe2, Lock, Mail, MapPin, Network, Radar, Shield, ShieldCheck, Target,
  Terminal, Linkedin, Send, GraduationCap, Trophy, ChevronRight,
} from "lucide-react";

import adithyaImg from "@/assets/adithya.jpg";
import { Crosshair } from "@/components/ops/Crosshair";
import { MatrixRain } from "@/components/ops/MatrixRain";
import { ParticleNetwork } from "@/components/ops/ParticleNetwork";
import { Preloader } from "@/components/ops/Preloader";
import { Typewriter } from "@/components/ops/Typewriter";
import { Reveal } from "@/components/ops/Reveal";
import { Nav } from "@/components/ops/Nav";
import { ThreatDashboard } from "@/components/ops/ThreatDashboard";
import { MitreMap } from "@/components/ops/MitreMap";
import { toast } from "@/hooks/use-toast";

const SHIELD_ASCII = `   ___
  /   \\
 |  ▲  |
 |  █  |
  \\___/`;

const stats = [
  { v: "4.5+", l: "YEARS IT" },
  { v: "2+", l: "YEARS SOC" },
  { v: "24/7", l: "MONITORING" },
  { v: "3", l: "SIEM PLATFORMS" },
];

const skills: { name: string; level: "Proficient" | "Advanced" | "Expert"; pct: number }[] = [
  { name: "SIEM Operations (Splunk / Guardlogix)", level: "Expert", pct: 95 },
  { name: "Threat Hunting & IOC Enrichment", level: "Advanced", pct: 85 },
  { name: "MITRE ATT&CK Mapping & Detection Eng.", level: "Advanced", pct: 82 },
  { name: "Phishing Analysis & Sandbox Detonation", level: "Expert", pct: 92 },
  { name: "EDR (CrowdStrike Falcon)", level: "Advanced", pct: 80 },
  { name: "Incident Response & Playbooks", level: "Proficient", pct: 75 },
];

const accessChain = ["Splunk", "Guardlogix", "CrowdStrike", "MITRE ATT&CK"];

type ToolCat = "SIEM" | "EDR" | "Network" | "Threat Intel" | "OSINT" | "Ticketing";
const catColor: Record<ToolCat, string> = {
  SIEM: "primary", EDR: "secondary", Network: "accent",
  "Threat Intel": "warning", OSINT: "primary", Ticketing: "secondary",
};

const tools: { name: string; cat: ToolCat; desc: string }[] = [
  { name: "Splunk", cat: "SIEM", desc: "Enterprise SIEM — daily alert triage, SPL queries, custom correlation searches." },
  { name: "Guardlogix", cat: "SIEM", desc: "Deployed end-to-end at Xiarch with detection rules mapped to MITRE ATT&CK." },
  { name: "Wazuh", cat: "SIEM", desc: "Open-source XDR — log analysis, FIM, vulnerability detection." },
  { name: "ELK Stack", cat: "SIEM", desc: "Elastic + Logstash + Kibana for custom log pipelines and dashboards." },
  { name: "CrowdStrike Falcon", cat: "EDR", desc: "Endpoint telemetry, real-time response, hunt queries." },
  { name: "Wireshark", cat: "Network", desc: "Packet-level analysis for C2 beaconing and lateral movement." },
  { name: "Snort", cat: "Network", desc: "Signature-based NIDS — custom rule authoring." },
  { name: "Nessus", cat: "Network", desc: "Vulnerability scanning and validation." },
  { name: "Any.Run", cat: "Threat Intel", desc: "Interactive sandbox — phishing payload detonation." },
  { name: "VirusTotal", cat: "Threat Intel", desc: "Multi-engine IOC validation and pivot intelligence." },
  { name: "AbuseIPDB", cat: "Threat Intel", desc: "Reputation lookup integrated into SIEM enrichment." },
  { name: "MITRE ATT&CK", cat: "OSINT", desc: "TTP framework — every detection mapped." },
  { name: "JIRA", cat: "Ticketing", desc: "Incident lifecycle, evidence chain, SLA tracking." },
  { name: "ServiceNow", cat: "Ticketing", desc: "Enterprise ITSM — change & incident workflows." },
];

const missions = [
  {
    status: "ACTIVE", code: "OP-XB-2025",
    role: "SOC Analyst L1", org: "Xiarch Bharat", loc: "Gurugram",
    period: "Oct 2025 — Present",
    ops: [
      "Deployed Guardlogix SIEM end-to-end across enterprise estate.",
      "Configured agents on Windows & Linux endpoints with hardened policies.",
      "Authored custom detection rules mapped to MITRE ATT&CK techniques.",
      "Implemented File Integrity Monitoring (FIM) on critical assets.",
      "Integrated threat intel feeds for IOC enrichment and correlation.",
    ],
  },
  {
    status: "COMPLETE", code: "OP-CGS-2019",
    role: "Senior Associate (SOC L1)", org: "Carelon Global Solutions", loc: "Hyderabad",
    period: "Mar 2019 — Nov 2023",
    ops: [
      "24x7 Splunk SIEM monitoring across global healthcare infrastructure.",
      "Alert triage, prioritization, and tier-2 escalation.",
      "Phishing analysis with sandbox detonation in Any.Run.",
      "IOC validation pipeline using VirusTotal & AbuseIPDB.",
      "Full incident lifecycle tracked in JIRA with playbook adherence.",
    ],
  },
  {
    status: "COMPLETE", code: "OP-OGS-2015",
    role: "Senior Installation Associate", org: "Optum Global Solutions", loc: "Hyderabad",
    period: "Aug 2015 — Dec 2018",
    ops: [
      "Enterprise network device configuration and rollout.",
      "Hardware onboarding for thousands of endpoints.",
      "Vendor management and procurement coordination.",
    ],
  },
];

const achievements = [
  { icon: Trophy, t: "Low False-Positive Rate", d: "Maintained consistently low false positive rates through precise alert triage and tuning." },
  { icon: Shield, t: "SOC Playbook Author", d: "Developed playbooks that improved response efficiency and audit compliance." },
  { icon: Network, t: "Threat Intel Integrator", d: "Wired VirusTotal & AbuseIPDB feeds directly into SIEM for instant IOC validation." },
  { icon: Activity, t: "Alert Fatigue Killer", d: "Tuned detection rules across Splunk and Guardlogix to slash noise without losing signal." },
];

const Index = () => {
  const [booted, setBooted] = useState(false);
  const [form, setForm] = useState({ target: "", subject: "", message: "" });
  const filled = form.target && form.subject && form.message;

  useEffect(() => {
    document.title = "Adithya Sowmithri — SOC Analyst | Threat Hunter | Detection Engineer";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Adithya Sowmithri — Senior SOC Analyst, Threat Hunter & Detection Engineer in Gurugram. ISC2 CC certified. Splunk, Guardlogix, CrowdStrike & MITRE ATT&CK.");
    document.head.appendChild(meta);

    const link = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    link.setAttribute("rel", "canonical");
    link.setAttribute("href", window.location.href);
    document.head.appendChild(link);
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "› TRANSMISSION SENT",
      description: "Encrypted channel established. Operator will respond shortly.",
    });
    setForm({ target: "", subject: "", message: "" });
  };

  return (
    <div className="scanlines min-h-screen relative">
      {!booted && <Preloader onDone={() => setBooted(true)} />}
      <Crosshair />
      <MatrixRain />

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Adithya Sowmithri",
            jobTitle: "SOC Analyst, Threat Hunter, Detection Engineer",
            address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressCountry: "IN" },
            email: "mailto:sowmithriadithya2@gmail.com",
            sameAs: ["https://linkedin.com/in/adithya-sowmithri"],
          }),
        }}
      />

      <Nav />

      <main className="relative z-10">
        {/* HERO */}
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0">
            <ParticleNetwork density={90} />
          </div>
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

          <div className="relative max-w-7xl mx-auto w-full px-5 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <pre className="font-mono text-primary text-glow text-[10px] sm:text-xs leading-tight mb-4 opacity-80 whitespace-pre">
{SHIELD_ASCII}
              </pre>

              <div className="font-code text-xs text-muted-foreground tracking-widest mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-glow" />
                OPERATOR.STATUS = ONLINE · GURUGRAM, IN
              </div>

              <h1 className="glitch font-mono text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight" data-text="ADITHYA SOWMITHRI">
                ADITHYA<br/>SOWMITHRI
              </h1>

              <div className="mt-6 text-lg sm:text-xl text-foreground/85">
                <span className="text-muted-foreground font-code">$ role --current = </span>
                <Typewriter
                  words={["SOC Analyst", "Threat Hunter", "Detection Engineer", "SIEM Specialist", "Blue Team Operator"]}
                />
              </div>

              <p className="mt-6 max-w-xl text-foreground/75 leading-relaxed">
                I don't just monitor threats — <span className="text-primary text-glow">I hunt them.</span> Senior SOC analyst with
                4.5+ years in IT and 2+ years dedicated to security operations, detection engineering, and threat intel.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 pulse-ring px-3 py-1.5 rounded-sm border border-primary/50 bg-primary/10">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                <span className="font-mono text-[11px] tracking-[0.25em] text-primary text-glow">ISC2 CC CERTIFIED</span>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#contact"
                  className="group relative inline-flex items-center gap-2 px-6 py-3 font-mono text-xs tracking-[0.2em] text-primary border border-primary/60 rounded-full bg-primary/5 hover:bg-primary/15 hover:shadow-glow transition-all">
                  <Download className="w-4 h-4" /> DOWNLOAD RESUME
                  <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                        style={{ boxShadow: "0 0 30px hsl(var(--primary) / 0.55)" }} />
                </a>
                <a href="#intel"
                  className="inline-flex items-center gap-2 px-6 py-3 font-mono text-xs tracking-[0.2em] text-secondary border border-secondary/60 rounded-full bg-secondary/5 hover:bg-secondary/15 hover:shadow-glow-amber transition-all">
                  <Eye className="w-4 h-4" /> VIEW THREAT INTEL
                </a>
              </div>
            </div>

            {/* Globe panel */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-full border border-primary/20 animate-spin-slow" />
                <div className="absolute inset-6 rounded-full border border-accent/20 animate-spin-slow [animation-direction:reverse]" />
                <div className="absolute inset-12 rounded-full border border-primary/30" style={{ animation: "spin-slow 14s linear infinite" }} />

                {/* Wireframe globe */}
                <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
                  <defs>
                    <radialGradient id="globeFill" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="100" cy="100" r="70" fill="url(#globeFill)" stroke="hsl(var(--primary))" strokeWidth="0.6" />
                  {[20, 35, 50, 65, 80, 95].map((r) => (
                    <ellipse key={r} cx="100" cy="100" rx={r} ry="70" fill="none" stroke="hsl(var(--primary) / 0.3)" strokeWidth="0.4" />
                  ))}
                  {[15, 30, 45, 60, 75].map((r) => (
                    <ellipse key={r} cx="100" cy="100" rx="70" ry={r} fill="none" stroke="hsl(var(--primary) / 0.25)" strokeWidth="0.4" />
                  ))}
                  <g style={{ animation: "spin-slow 22s linear infinite", transformOrigin: "100px 100px" }}>
                    <circle cx="135" cy="78" r="2.4" fill="hsl(var(--secondary))" style={{ filter: "drop-shadow(0 0 4px hsl(var(--secondary)))" }} />
                    <circle cx="135" cy="78" r="6" fill="none" stroke="hsl(var(--secondary))" strokeWidth="0.5" opacity="0.5">
                      <animate attributeName="r" from="3" to="10" dur="1.6s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.7" to="0" dur="1.6s" repeatCount="indefinite" />
                    </circle>
                  </g>
                </svg>

                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass px-3 py-1.5 rounded-sm">
                  <div className="font-code text-[10px] tracking-widest text-primary flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" /> 28.4595°N, 77.0266°E · GURUGRAM
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-code text-[10px] tracking-widest text-muted-foreground animate-pulse">
            ▼ SCROLL TO ENGAGE
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="relative py-24 px-5 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionHeader code="01" eyebrow="THREAT PROFILE" title="OPERATOR DOSSIER" />
            </Reveal>

            <div className="grid lg:grid-cols-12 gap-6 mt-10">
              {/* Profile dossier card */}
              <Reveal className="lg:col-span-5">
                <div className="glass p-6 rounded-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 px-3 py-1 bg-destructive/20 border-l border-b border-destructive/50">
                    <span className="font-code text-[10px] tracking-widest text-destructive">CLASSIFIED</span>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="relative shrink-0">
                      <div className="absolute -inset-1 bg-gradient-neon opacity-60 blur-md" />
                      <img
                        src={adithyaImg}
                        alt="Adithya Sowmithri portrait"
                        className="relative w-28 h-28 object-cover rounded-sm border border-primary/40 grayscale-[30%]"
                      />
                      <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-glow">
                        <ShieldCheck className="w-3.5 h-3.5 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="font-code text-xs space-y-1">
                      <div><span className="text-muted-foreground">CODENAME:</span> <span className="text-primary">A.SOWMITHRI</span></div>
                      <div><span className="text-muted-foreground">UNIT:</span> <span className="text-foreground">SOC L1 / BLUE TEAM</span></div>
                      <div><span className="text-muted-foreground">CLEARANCE:</span> <span className="text-primary">ISC2 CC</span></div>
                      <div><span className="text-muted-foreground">BASE:</span> <span className="text-foreground">GURUGRAM, IN</span></div>
                      <div><span className="text-muted-foreground">STATUS:</span> <span className="text-primary animate-pulse">● ACTIVE DUTY</span></div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3 text-sm text-foreground/80 leading-relaxed">
                    <p>
                      I run point on the front lines of detection. My day is spent
                      chasing anomalies through SIEM telemetry, validating IOCs against
                      threat intel, and tuning rules so the next attacker trips a wire
                      they didn't know existed.
                    </p>
                    <p>
                      My posture: <span className="text-primary text-glow">assume breach, hunt continuously, automate the boring.</span>
                    </p>
                  </div>

                  <div className="mt-5 pt-5 border-t border-primary/15 grid grid-cols-2 gap-3">
                    {stats.map((s) => (
                      <div key={s.l} className="text-center p-3 bg-surface-2/50 rounded-sm">
                        <div className="font-mono text-2xl text-primary text-glow">{s.v}</div>
                        <div className="font-code text-[10px] tracking-widest text-muted-foreground mt-1">{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Skills */}
              <Reveal className="lg:col-span-7" delay={120}>
                <div className="glass p-6 rounded-sm">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-mono text-lg text-foreground">CAPABILITY MATRIX</h3>
                    <span className="font-code text-[10px] tracking-widest text-muted-foreground">NO QUANTIFIERS · QUALITATIVE</span>
                  </div>
                  <ul className="space-y-4">
                    {skills.map((s) => (
                      <li key={s.name}>
                        <div className="flex justify-between items-baseline mb-1.5">
                          <span className="font-code text-sm text-foreground">{s.name}</span>
                          <span className={`font-mono text-[11px] tracking-widest text-glow
                            ${s.level === "Expert" ? "text-primary" : s.level === "Advanced" ? "text-accent" : "text-secondary"}`}>
                            {s.level.toUpperCase()}
                          </span>
                        </div>
                        <div className="h-2 bg-surface-2 rounded-sm overflow-hidden border border-primary/10">
                          <div
                            className="h-full bg-gradient-neon shadow-glow transition-all duration-1000"
                            style={{ width: `${s.pct}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Access chain */}
                  <div className="mt-7 pt-5 border-t border-primary/15">
                    <div className="font-code text-[11px] tracking-widest text-muted-foreground mb-3">CLEARANCE CHAIN</div>
                    <div className="flex flex-wrap items-center gap-2">
                      {accessChain.map((a, i) => (
                        <div key={a} className="flex items-center gap-2">
                          <span className="font-mono text-xs px-3 py-1.5 border border-primary/40 bg-primary/5 text-primary rounded-sm">{a}</span>
                          {i < accessChain.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-primary/60" />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ARSENAL */}
        <section id="arsenal" className="relative py-24 px-5 lg:px-8 bg-surface/30">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionHeader code="02" eyebrow="TECHNICAL TOOLS" title="ARSENAL" />
              <p className="mt-3 max-w-2xl text-foreground/70">
                Hex-grid weapon rack. Each tile is a tool I run in production. Hover for engagement context.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {tools.map((t, i) => (
                <Reveal key={t.name} delay={i * 35}>
                  <ToolHex tool={t} />
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2 justify-center">
              {(Object.keys(catColor) as ToolCat[]).map((c) => (
                <span key={c} className={`font-code text-[10px] tracking-widest px-3 py-1 rounded-sm border
                  border-${catColor[c]}/40 text-${catColor[c]} bg-${catColor[c]}/5`}>
                  {c.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* MISSIONS */}
        <section id="missions" className="relative py-24 px-5 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <SectionHeader code="03" eyebrow="MISSION LOG" title="OPERATIONAL HISTORY" />
            </Reveal>

            <div className="mt-12 relative">
              <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent shadow-glow" />
              <div className="space-y-8">
                {missions.map((m, idx) => (
                  <Reveal key={m.code} delay={idx * 80}>
                    <MissionCard mission={m} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTEL DASHBOARD */}
        <section id="intel" className="relative py-24 px-5 lg:px-8 bg-surface/30">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <SectionHeader code="04" eyebrow="LIVE OPS" title="THREAT INTELLIGENCE DASHBOARD" />
              <p className="mt-3 max-w-2xl text-foreground/70">
                Synthetic SOC view rendered live in-browser. Charts and counters tick in real time.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-10">
                <ThreatDashboard />
              </div>
            </Reveal>
          </div>
        </section>

        {/* MITRE */}
        <section id="mitre" className="relative py-24 px-5 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <MitreMap />
            </Reveal>
          </div>
        </section>

        {/* CERTS & EDU */}
        <section id="certs" className="relative py-24 px-5 lg:px-8 bg-surface/30">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <SectionHeader code="05" eyebrow="CREDENTIALS" title="CLEARANCE & EDUCATION" />
            </Reveal>

            <div className="grid md:grid-cols-3 gap-5 mt-10">
              <Reveal>
                <CredCard
                  icon={ShieldCheck}
                  badgeColor="text-primary"
                  type="SECURITY CLEARANCE"
                  title="ISC2 — Certified in Cybersecurity (CC)"
                  meta="ISC2 · Active"
                  hologram
                />
              </Reveal>
              <Reveal delay={100}>
                <CredCard
                  icon={GraduationCap}
                  badgeColor="text-accent"
                  type="ACADEMIC CLEARANCE"
                  title="MBA"
                  meta="Osmania University"
                />
              </Reveal>
              <Reveal delay={200}>
                <CredCard
                  icon={GraduationCap}
                  badgeColor="text-secondary"
                  type="ACADEMIC CLEARANCE"
                  title="B.Sc. Computer Science"
                  meta="Osmania University"
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="commendations" className="relative py-24 px-5 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <SectionHeader code="06" eyebrow="COMMENDATIONS" title="FIELD ACHIEVEMENTS" />
            </Reveal>

            <div className="grid md:grid-cols-2 gap-4 mt-10">
              {achievements.map((a, i) => (
                <Reveal key={a.t} delay={i * 80}>
                  <div className="glass p-5 rounded-sm flex gap-4 hover:border-primary/60 transition-all hover:shadow-glow">
                    <div className="shrink-0 w-12 h-12 rounded-sm bg-primary/10 border border-primary/40 flex items-center justify-center">
                      <a.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-mono text-sm text-foreground mb-1">{a.t}</div>
                      <p className="text-sm text-foreground/70 leading-relaxed">{a.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative py-24 px-5 lg:px-8 bg-surface/30">
          <div className="max-w-5xl mx-auto">
            <Reveal>
              <SectionHeader code="07" eyebrow="SECURE CHANNEL" title="OPEN A SECURE CHANNEL" />
            </Reveal>

            <div className="grid lg:grid-cols-5 gap-6 mt-10">
              <Reveal className="lg:col-span-3">
                <form onSubmit={onSubmit} className="glass p-6 rounded-sm font-code">
                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-primary/20">
                    <div className="flex items-center gap-2 text-primary text-xs">
                      <Terminal className="w-4 h-4" />
                      <span className="tracking-widest">root@adithya:~$ transmit</span>
                    </div>
                    <Lock className={`w-4 h-4 transition-colors ${filled ? "text-primary text-glow" : "text-muted-foreground"}`} />
                  </div>

                  {[
                    { k: "target", label: "--target", placeholder: "operator.name", type: "text" },
                    { k: "subject", label: "--subject", placeholder: "incident summary", type: "text" },
                  ].map((f) => (
                    <label key={f.k} className="block mb-4">
                      <span className="text-primary text-xs">{f.label} </span>
                      <input
                        required
                        type={f.type}
                        value={(form as any)[f.k]}
                        onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                        placeholder={f.placeholder}
                        className="mt-1 w-full bg-input/40 border border-primary/20 focus:border-primary/70 focus:shadow-glow outline-none px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 rounded-sm transition-all"
                      />
                    </label>
                  ))}

                  <label className="block mb-5">
                    <span className="text-primary text-xs">--message </span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="describe payload..."
                      className="mt-1 w-full bg-input/40 border border-primary/20 focus:border-primary/70 focus:shadow-glow outline-none px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 rounded-sm transition-all resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3 font-mono text-xs tracking-[0.25em] text-primary border border-primary bg-primary/10 hover:bg-primary/20 hover:shadow-glow transition-all rounded-sm"
                  >
                    <Send className="w-4 h-4" /> TRANSMIT MESSAGE
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </Reveal>

              <Reveal className="lg:col-span-2" delay={120}>
                <div className="glass p-6 rounded-sm h-full">
                  <div className="font-code text-[11px] tracking-widest text-muted-foreground mb-4">ENCRYPTED ENDPOINTS</div>

                  <a href="mailto:sowmithriadithya2@gmail.com" className="group flex items-start gap-3 p-3 rounded-sm border border-primary/20 hover:border-primary/60 hover:bg-primary/5 transition-all mb-3">
                    <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-code text-[10px] tracking-widest text-muted-foreground">EMAIL</div>
                      <div className="font-mono text-sm text-foreground group-hover:text-primary break-all">sowmithriadithya2@gmail.com</div>
                    </div>
                  </a>

                  <a href="https://linkedin.com/in/adithya-sowmithri" target="_blank" rel="noreferrer"
                    className="group flex items-start gap-3 p-3 rounded-sm border border-primary/20 hover:border-primary/60 hover:bg-primary/5 transition-all mb-3">
                    <Linkedin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-code text-[10px] tracking-widest text-muted-foreground">LINKEDIN</div>
                      <div className="font-mono text-sm text-foreground group-hover:text-primary">/in/adithya-sowmithri</div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 p-3 rounded-sm border border-primary/20">
                    <Globe2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="font-code text-[10px] tracking-widest text-muted-foreground">LOCATION</div>
                      <div className="font-mono text-sm text-foreground">Gurugram, IN</div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-primary/15">
                    <div className="font-code text-[10px] tracking-widest text-muted-foreground mb-2">FINGERPRINT</div>
                    <div className="font-code text-[10px] text-primary text-glow break-all">
                      SHA256:9f8a:2d:1b:4e:8c:7a:9f:0d:3b:5e:2a:1c:8f:6d:4b
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <footer className="relative py-8 px-5 lg:px-8 border-t border-primary/20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="font-code text-[11px] tracking-widest text-muted-foreground text-center md:text-left">
              SECURED BY <span className="text-primary">ADITHYA SOWMITHRI</span> · ISC2 CERTIFIED · ALL RIGHTS RESERVED · {new Date().getFullYear()}
            </div>
            <div className="font-code text-[10px] tracking-widest text-muted-foreground flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              UPLINK STABLE · LATENCY 12ms
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

/* ---------- subcomponents ---------- */

const SectionHeader = ({ code, eyebrow, title }: { code: string; eyebrow: string; title: string }) => (
  <div>
    <div className="font-code text-xs tracking-[0.3em] text-primary mb-2 flex items-center gap-3">
      <span className="text-muted-foreground">// {code}</span>
      <span className="h-px w-12 bg-primary/60" />
      {eyebrow}
    </div>
    <h2 className="font-mono text-3xl md:text-5xl text-foreground">{title}</h2>
  </div>
);

const ToolHex = ({ tool }: { tool: typeof tools[number] }) => {
  const color = catColor[tool.cat];
  return (
    <div className="group relative aspect-square">
      <div className={`hex absolute inset-0 bg-gradient-to-br from-${color}/15 to-transparent border border-${color}/30 transition-all duration-300 group-hover:from-${color}/30 group-hover:scale-105`}
           style={{ boxShadow: `0 0 0 1px hsl(var(--${color}) / 0.2)` }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3">
        <div className={`w-7 h-7 rounded-sm bg-${color}/20 border border-${color}/50 flex items-center justify-center mb-1.5`}>
          <Cpu className={`w-3.5 h-3.5 text-${color}`} />
        </div>
        <div className="font-mono text-[11px] text-foreground leading-tight">{tool.name}</div>
        <div className={`font-code text-[8px] tracking-widest text-${color} mt-1`}>{tool.cat.toUpperCase()}</div>
      </div>
      <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full z-20 w-56 glass-strong p-3 rounded-sm pointer-events-none">
        <div className="font-code text-[10px] text-primary tracking-widest mb-1">{tool.cat.toUpperCase()}</div>
        <div className="text-xs text-foreground/85 leading-snug">{tool.desc}</div>
      </div>
    </div>
  );
};

const MissionCard = ({ mission }: { mission: typeof missions[number] }) => {
  const [open, setOpen] = useState(mission.status === "ACTIVE");
  const isActive = mission.status === "ACTIVE";
  return (
    <div className="relative pl-12 md:pl-16">
      <div className={`absolute left-0 md:left-2 top-3 w-8 h-8 rounded-full flex items-center justify-center border-2
        ${isActive ? "border-primary bg-primary/20 shadow-glow" : "border-muted-foreground/40 bg-surface-2"}`}>
        {isActive
          ? <Radar className="w-4 h-4 text-primary animate-pulse" />
          : <FileSearch className="w-4 h-4 text-muted-foreground" />}
      </div>

      <button onClick={() => setOpen((v) => !v)} className="w-full text-left glass p-5 rounded-sm hover:border-primary/60 transition-colors group">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`font-code text-[10px] tracking-widest px-2 py-0.5 rounded-sm
                ${isActive ? "bg-primary/20 text-primary border border-primary/50" : "bg-muted text-muted-foreground border border-border"}`}>
                MISSION {mission.status}
              </span>
              <span className="font-code text-[10px] text-muted-foreground tracking-widest">{mission.code}</span>
            </div>
            <h3 className="font-mono text-lg text-foreground">{mission.role}</h3>
            <div className="font-code text-xs text-primary mt-0.5">{mission.org} <span className="text-muted-foreground">· {mission.loc}</span></div>
          </div>
          <div className="font-code text-[11px] text-muted-foreground tracking-widest text-right">
            <div className="flex items-center gap-1.5"><Briefcase className="w-3 h-3" /> {mission.period}</div>
          </div>
        </div>

        <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"}`}>
          <ul className="overflow-hidden space-y-1.5">
            {mission.ops.map((o) => (
              <li key={o} className="font-code text-xs text-foreground/80 pl-4 relative">
                <span className="absolute left-0 top-2 w-1.5 h-1.5 bg-primary rounded-full shadow-glow" />
                {o}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-3 font-code text-[10px] tracking-widest text-primary/70 group-hover:text-primary">
          {open ? "▲ COLLAPSE BRIEF" : "▼ EXPAND BRIEF"}
        </div>
      </button>
    </div>
  );
};

const CredCard = ({ icon: Icon, type, title, meta, badgeColor, hologram }: {
  icon: any; type: string; title: string; meta: string; badgeColor: string; hologram?: boolean;
}) => (
  <div className="relative group">
    {hologram && <div className="absolute -inset-0.5 holo opacity-50 group-hover:opacity-90 transition-opacity rounded-sm" />}
    <div className="relative glass p-6 rounded-sm h-full">
      <div className="flex items-start justify-between mb-5">
        <div className={`w-12 h-12 rounded-sm bg-${badgeColor.split('-')[1]}/10 border border-current/40 flex items-center justify-center ${badgeColor}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="font-code text-[10px] tracking-widest text-muted-foreground">ID://VERIFIED</div>
      </div>
      <div className="font-code text-[10px] tracking-widest text-muted-foreground mb-2">{type}</div>
      <h3 className="font-mono text-base text-foreground leading-snug">{title}</h3>
      <div className="font-code text-xs text-foreground/70 mt-2">{meta}</div>
      <div className="mt-5 pt-4 border-t border-primary/15 flex items-center justify-between">
        <Fingerprint className={`w-5 h-5 ${badgeColor}`} />
        <span className="font-code text-[10px] text-primary text-glow">● ACTIVE</span>
      </div>
    </div>
  </div>
);

export default Index;
