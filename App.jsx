import React from "react";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, PauseCircle, PlayCircle, PhoneCall, Library, Shield, Server, Activity, Settings, Route, FileText, HardDrive, AlertTriangle, UserCog } from "lucide-react";

// Helper components
const Row = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">{children}</div>
);

const KV = ({ label, children }) => (
  <div className="flex flex-col gap-2 p-4 rounded-2xl border bg-white/50">
    <Label className="text-sm text-muted-foreground">{label}</Label>
    {children}
  </div>
);

const Section = ({ title, icon: Icon, description, children, right }) => (
  <Card className="rounded-2xl shadow-sm">
    <CardHeader className="flex flex-row items-start justify-between gap-4">
      <div>
        <CardTitle className="flex items-center gap-2 text-lg">
          {Icon && <Icon className="w-5 h-5" />} {title}
        </CardTitle>
        {description && (
          <CardDescription className="mt-1 max-w-3xl">{description}</CardDescription>
        )}
      </div>
      {right}
    </CardHeader>
    <CardContent>{children}</CardContent>
  </Card>
);

export default function AdminConsoleVoiceAI() {
  const [agentEnabled, setAgentEnabled] = useState(true);
  const [recordingEnabled, setRecordingEnabled] = useState(true);
  const [piiRedaction, setPiiRedaction] = useState({
    baseline: true,
    voiceBiometrics: true,
    employerDetails: true,
    socialHandles: true,
    ipAddresses: true,
  });

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 to-white p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Voice AI Admin Console</h1>
            <p className="text-muted-foreground">Control agents, routing, flows, knowledge, security, monitoring, and platform settings.</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={agentEnabled ? "default" : "secondary"} className="rounded-full px-3 py-1">
              Status: {agentEnabled ? "Online" : "Paused"}
            </Badge>
            <Button variant={agentEnabled ? "secondary" : "default"} onClick={() => setAgentEnabled(!agentEnabled)} className="rounded-2xl">
              {agentEnabled ? (<><PauseCircle className="w-4 h-4 mr-2"/>Pause Agents</>) : (<><PlayCircle className="w-4 h-4 mr-2"/>Resume Agents</>)}
            </Button>
          </div>
        </header>

        <Tabs defaultValue="agents" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-12 gap-2">
            <TabsTrigger value="agents" className="rounded-xl"><PhoneCall className="w-4 h-4 mr-2"/>Agents</TabsTrigger>
            <TabsTrigger value="telephony" className="rounded-xl"><PhoneCall className="w-4 h-4 mr-2"/>Telephony</TabsTrigger>
            <TabsTrigger value="routing" className="rounded-xl"><Route className="w-4 h-4 mr-2"/>Routing</TabsTrigger>
            <TabsTrigger value="flows" className="rounded-xl"><Activity className="w-4 h-4 mr-2"/>Flows</TabsTrigger>
            <TabsTrigger value="knowledge" className="rounded-xl"><Library className="w-4 h-4 mr-2"/>Knowledge</TabsTrigger>
            <TabsTrigger value="security" className="rounded-xl"><Shield className="w-4 h-4 mr-2"/>Security</TabsTrigger>
            <TabsTrigger value="monitoring" className="rounded-xl"><Server className="w-4 h-4 mr-2"/>Monitoring</TabsTrigger>
            <TabsTrigger value="audit" className="rounded-xl"><FileText className="w-4 h-4 mr-2"/>Audit</TabsTrigger>
            <TabsTrigger value="regions" className="rounded-xl"><HardDrive className="w-4 h-4 mr-2"/>Regions</TabsTrigger>
            <TabsTrigger value="dr" className="rounded-xl"><AlertTriangle className="w-4 h-4 mr-2"/>DR/Failover</TabsTrigger>
            <TabsTrigger value="costs" className="rounded-xl"><Server className="w-4 h-4 mr-2"/>Costs</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-xl"><Settings className="w-4 h-4 mr-2"/>Settings</TabsTrigger>
          </TabsList>

          {/* Agents */}
          <TabsContent value="agents" className="space-y-6">
            <Section title="Agent Profiles" icon={PhoneCall} description="Create and manage agents, languages, concurrency, and latency targets." right={<Button className="rounded-2xl">New Agent</Button>}>
              <Row>
                <KV label="Agent Name"><Input placeholder="e.g., Fleet Receptionist"/></KV>
                <KV label="Languages">
                  <Select>
                    <SelectTrigger className="w-full"><SelectValue placeholder="Select languages"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
              </Row>
              <Row>
                <KV label="Max Concurrent Calls (cap)"><Slider defaultValue={[30]} max={120} step={5} className="max-w-md"/></KV>
                <KV label="Voice Latency Targets">
                  <div className="grid grid-cols-3 gap-3">
                    <div><Label>ASR start (ms)</Label><Input defaultValue={800}/></div>
                    <div><Label>TTS start (ms)</Label><Input defaultValue={1000}/></div>
                    <div><Label>End-to-end (ms)</Label><Input defaultValue={3000}/></div>
                  </div>
                </KV>
              </Row>
              <Row>
                <KV label="Recording & Transcripts">
                  <div className="flex items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2"><Switch checked={recordingEnabled} onCheckedChange={setRecordingEnabled}/><span>Enable call recording (with consent)</span></div>
                      <p className="text-sm text-muted-foreground">Retention: 30–90 days PoC; configurable for production.</p>
                    </div>
                    <Select>
                      <SelectTrigger className="w-56"><SelectValue placeholder="Retention policy"/></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 days</SelectItem>
                        <SelectItem value="60">60 days</SelectItem>
                        <SelectItem value="90">90 days</SelectItem>
                        <SelectItem value="custom">Custom…</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </KV>
                <KV label="PII Redaction (transcripts/logs)">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.keys(piiRedaction).map((k) => (
                      <div key={k} className="flex items-center gap-2">
                        <Switch checked={piiRedaction[k]} onCheckedChange={(v)=>setPiiRedaction({...piiRedaction,[k]:v})}/>
                        <span className="capitalize">{k.replace(/([A-Z])/g,' $1')}</span>
                      </div>
                    ))}
                  </div>
                </KV>
              </Row>
            </Section>

            <Section title="Supervisor Controls" icon={UserCog} description="Enable human-in-the-loop and oversight features.">
              <Row>
                <KV label="Assistant-first / Person-first">
                  <div className="flex items-center gap-4"><Badge>Assistant-first</Badge><Switch/><Badge variant="secondary">Person-first</Badge></div>
                </KV>
                <KV label="Takeover / Transfer / Pause">
                  <div className="flex gap-2 flex-wrap">
                    <Button variant="secondary" className="rounded-2xl"><PlayCircle className="w-4 h-4 mr-2"/>Takeover</Button>
                    <Button variant="secondary" className="rounded-2xl"><Route className="w-4 h-4 mr-2"/>Transfer</Button>
                    <Button variant="destructive" className="rounded-2xl"><PauseCircle className="w-4 h-4 mr-2"/>Pause</Button>
                  </div>
                </KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Telephony */}
          <TabsContent value="telephony" className="space-y-6">
            <Section title="Providers & Edge" icon={PhoneCall} description="Configure PSTN/CCaaS providers and SBCs.">
              <Row>
                <KV label="Primary Provider">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="RingCentral / Zoom Phone / Direct Routing (SBC)"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rc">RingCentral</SelectItem>
                      <SelectItem value="zoom">Zoom Phone</SelectItem>
                      <SelectItem value="sbc">Direct Routing (SBC)</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
                <KV label="Fallback Provider">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Optional"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="rc">RingCentral</SelectItem>
                      <SelectItem value="zoom">Zoom Phone</SelectItem>
                      <SelectItem value="sbc">Direct Routing (SBC)</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
              </Row>
              <Row>
                <KV label="SBC Health Check URL"><Input placeholder="https://sbc.company.com/health"/></KV>
                <KV label="Provider Failover Policy"><Textarea placeholder="Trigger on: provider 5xx, call setup error rate > X%, jitter > Yms; switch to fallback."/></KV>
              </Row>
            </Section>
            <Section title="Azure Comms (ACS) & Voice Settings" icon={PhoneCall} description="Configure ACS resources and voice model parameters.">
              <Row>
                <KV label="ACS Resource"><Input placeholder="acs-voiceai-prod"/></KV>
                <KV label="Codec / Sample Rate"><Input placeholder="e.g., PCM 16kHz"/></KV>
              </Row>
              <Row>
                <KV label="Caching / Prompts"><Textarea placeholder="Cache TTS prompts, prefetch intents, configure edge cache TTL."/></KV>
                <KV label="Consent Prompt"><Textarea placeholder="Voice consent script played before recording/transcription."/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Routing */}
          <TabsContent value="routing" className="space-y-6">
            <Section title="Routing Matrix" icon={Route} description="Define routing by topic/department and schedules." right={<Button className="rounded-2xl">Export Matrix</Button>}>
              <Row>
                <KV label="Topic / Department"><Input placeholder="e.g., Accidents → Coordinators"/></KV>
                <KV label="Schedule">
                  <Select>
                    <SelectTrigger className="w-full"><SelectValue placeholder="Business hours / After-hours / Holidays"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bh">Business Hours</SelectItem>
                      <SelectItem value="ah">After Hours</SelectItem>
                      <SelectItem value="hol">Holidays</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
              </Row>
              <Row>
                <KV label="Overflow Rules"><Textarea placeholder="Queue thresholds, backup teams, callback policies, timeouts."/></KV>
                <KV label="Bypass Scenarios"><Textarea placeholder="Legal, escalations, accessibility, weather-critical, accident reporting → direct-to-human"/></KV>
              </Row>
            </Section>
            <Section title="Traffic Manager Policies" icon={Route} description="Edge traffic control between regions/providers.">
              <Row>
                <KV label="Policy Mode">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Performance / Weighted / Geographic"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="perf">Performance</SelectItem>
                      <SelectItem value="w">Weighted</SelectItem>
                      <SelectItem value="geo">Geographic</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
                <KV label="Weighted Split"><Input placeholder="us-east=50, ca-central=50"/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Flows */}
          <TabsContent value="flows" className="space-y-6">
            <Section title="Workflow Orchestration" icon={Activity} description="Design voice + backend workflows. Triggers, actions, error handling.">
              <Row>
                <KV label="Flow Name"><Input placeholder="e.g., Incident Intake v1"/></KV>
                <KV label="Trigger">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Inbound call / Outbound / Event / Timer"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="in">Inbound Call</SelectItem>
                      <SelectItem value="out">Outbound Campaign</SelectItem>
                      <SelectItem value="evt">Webhook/Event (Event Grid)</SelectItem>
                      <SelectItem value="tim">Timer/Schedule</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
              </Row>
              <Row>
                <KV label="Actions"><Textarea placeholder="Call Gear Flow API, write to SQL, post Teams alert, create ticket, etc."/></KV>
                <KV label="Error Handling (DLQ)"><Textarea placeholder="On error → retry policy, send to dead-letter queue (Service Bus), create ticket via API, notify on-call."/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Knowledge */}
          <TabsContent value="knowledge" className="space-y-6">
            <Section title="Knowledge Sources" icon={Library} description="Manage KB docs, ingestion, embeddings, and permissions.">
              <Row>
                <KV label="Sources">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-2"><Switch defaultChecked/><span>SharePoint (tag: Fleet Services AI Ingest)</span></div>
                    <div className="flex items-center gap-2"><Switch/><span>Internal APIs (e.g., Gear Flow)</span></div>
                    <div className="flex items-center gap-2"><Switch/><span>Vetted External Sources</span></div>
                    <div className="flex items-center gap-2"><Switch/><span>Manual Uploads</span></div>
                  </div>
                </KV>
                <KV label="Indexer Schedule">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="On approval / Hourly / Daily / Weekly"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="instant">Immediate on Approval</SelectItem>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
              </Row>
              <Row>
                <KV label="Permissions Enforcement"><div className="flex items-center gap-2"><Switch defaultChecked/><span>Restrict answers to caller/agent authorization</span></div></KV>
                <KV label="Ingestion Notes"><Textarea placeholder="Curation rules, metadata tags, RAG grounding, evaluation checks."/></KV>
              </Row>
            </Section>
            <Section title="KB Versioning & Rollouts" icon={Library} description="Stage, test, and gradually roll out knowledge updates.">
              <Row>
                <KV label="Active Version">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="v1.2.3 (Prod) / v1.2.4 (Staging)"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="prod">v1.2.3 (Prod)</SelectItem>
                      <SelectItem value="stg">v1.2.4 (Staging)</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
                <KV label="Canary / A-B %"><Input placeholder="e.g., 10% staging, 90% prod"/></KV>
              </Row>
              <Row>
                <KV label="Rollback Notes"><Textarea placeholder="Describe rollback criteria and steps."/></KV>
                <KV label="Pre-publish Checks"><Textarea placeholder="PII scan, link validation, embedding quality score thresholds."/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Security */}
          <TabsContent value="security" className="space-y-6">
            <Section title="Access, Identity & Compliance" icon={Shield} description="Configure SSO, roles, consent language, retention, and compliance checks.">
              <Row>
                <KV label="Company SSO Everywhere"><div className="flex items-center gap-2"><Switch defaultChecked/><span>Require SSO for all components</span></div></KV>
                <KV label="Consent Language"><Textarea placeholder="Enter consent script used before recording/transcription."/></KV>
              </Row>
              <Row>
                <KV label="Retention Policy">
                  <div className="flex items-center gap-3">
                    <Select>
                      <SelectTrigger className="w-48"><SelectValue placeholder="Select"/></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 days</SelectItem>
                        <SelectItem value="60">60 days</SelectItem>
                        <SelectItem value="90">90 days</SelectItem>
                        <SelectItem value="custom">Custom…</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input placeholder="If custom, enter days" className="w-40"/>
                  </div>
                </KV>
                <KV label="On-Call & Alerts"><Textarea placeholder="Define alert rules: failures, latency breaches, security events; on-call schedule & escalation."/></KV>
              </Row>
            </Section>
            <Section title="Secrets & Identity" icon={Shield} description="Key Vault, Managed Identity, key rotation policies.">
              <Row>
                <KV label="Key Vault URI"><Input placeholder="https://kv-voiceai-prod.vault.azure.net/"/></KV>
                <KV label="Managed Identity Bindings"><Textarea placeholder="List services bound to MI (Agents API, Ingestion, Search, Orchestrator)."/></KV>
              </Row>
              <Row>
                <KV label="Rotation Policy"><Textarea placeholder="Define rotation frequency and emergency rotation runbook."/></KV>
                <KV label="WAF / API Management"><Textarea placeholder="App Gateway/WAF rules; API Management products, rate limits, JWT validation."/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Monitoring */}
          <TabsContent value="monitoring" className="space-y-6">
            <Section title="SLA & Health" icon={Server} description="Track latency, error rates, utilization, and concurrency.">
              <Row>
                <KV label="Live Targets">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl border"><div className="text-sm text-muted-foreground">ASR start</div><div className="text-2xl font-semibold">≤ 800ms</div></div>
                    <div className="p-3 rounded-xl border"><div className="text-sm text-muted-foreground">TTS start</div><div className="text-2xl font-semibold">≤ 1s</div></div>
                    <div className="p-3 rounded-xl border"><div className="text-sm text-muted-foreground">End-to-end</div><div className="text-2xl font-semibold">≤ 3s</div></div>
                    <div className="p-3 rounded-xl border"><div className="text-sm text-muted-foreground">Concurrency</div><div className="text-2xl font-semibold">30–60</div></div>
                  </div>
                </KV>
                <KV label="Error Ingestion & Tickets"><div className="flex items-center gap-2"><Switch defaultChecked/><span>Create ticket via API on errors</span></div><p className="text-sm text-muted-foreground mt-2">Includes logs & redacted transcript snippet.</p></KV>
              </Row>
            </Section>
            <Section title="Observability Integrations" icon={Server} description="Wire up telemetry pipelines as in the diagram.">
              <Row>
                <KV label="Application Insights ID"><Input placeholder="apps-voiceai-prod"/></KV>
                <KV label="Log Analytics Workspace"><Input placeholder="law-voiceai-prod"/></KV>
              </Row>
              <Row>
                <KV label="Eventing"><Textarea placeholder="Event Grid topics; Service Bus namespaces/queues for metrics & audit."/></KV>
                <KV label="Alert Rules"><Textarea placeholder="Link to Azure Monitor alerts and action groups."/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Audit */}
          <TabsContent value="audit" className="space-y-6">
            <Section title="Audit Trail" icon={FileText} description="Searchable changes: takeovers, transfers, data access, KB edits.">
              <Row>
                <KV label="Search"><Input placeholder="User / action / resource / date range"/></KV>
                <KV label="Export"><Button className="rounded-2xl">Download CSV</Button></KV>
              </Row>
              <div className="text-sm text-muted-foreground">Entries: role changes, KB uploads, index runs, routing edits, consent text updates, retention updates.</div>
            </Section>
          </TabsContent>

          {/* Regions */}
          <TabsContent value="regions" className="space-y-6">
            <Section title="Deployments" icon={HardDrive} description="Manage multi-region deployments and data residency.">
              <Row>
                <KV label="Active Regions"><Input placeholder="us-east (primary), ca-central (warm)"/></KV>
                <KV label="Data Residency Rules"><Textarea placeholder="Transcripts stored in-region; recordings in-country; PII never leaves region."/></KV>
              </Row>
              <Row>
                <KV label="Replication Mode">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="SQL active geo-replication / storage GRS / search multi-replica"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sql">SQL active geo-replication</SelectItem>
                      <SelectItem value="grs">Storage GRS</SelectItem>
                      <SelectItem value="search">AI Search multi-replica</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
                <KV label="Traffic Weights"><Input placeholder="us-east=70, ca-central=30"/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* DR/Failover */}
          <TabsContent value="dr" className="space-y-6">
            <Section title="Runbooks & Targets" icon={AlertTriangle} description="Define RTO/RPO, failover drills, and automation.">
              <Row>
                <KV label="RTO / RPO Targets"><Input placeholder="RTO: 30m, RPO: 5m"/></KV>
                <KV label="Failover Drill Schedule"><Input placeholder="Quarterly (auto)"/></KV>
              </Row>
              <Row>
                <KV label="Automation"><Textarea placeholder="Traffic Manager flip, read-only guards, state sync verification, post-failover health checks."/></KV>
                <KV label="Rollback"><Textarea placeholder="Criteria and steps to revert to primary region."/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Costs */}
          <TabsContent value="costs" className="space-y-6">
            <Section title="Budgets & Quotas" icon={Server} description="Track usage and enforce caps for PoC and production.">
              <Row>
                <KV label="Monthly Budget Cap"><Input placeholder="$"/></KV>
                <KV label="Usage Quotas"><Textarea placeholder="ASR minutes, TTS minutes, concurrent calls, storage (GB), transcripts/day."/></KV>
              </Row>
              <Row>
                <KV label="Cost Alerts"><Textarea placeholder="Notify at 50/80/100% of budget; auto-throttle non-critical flows above 100%."/></KV>
                <KV label="Tagging Policy"><Textarea placeholder="env, app, owner, costCenter — enforced via policy."/></KV>
              </Row>
            </Section>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="space-y-6">
            <Section title="Platform Settings" icon={Settings} description="Global configurations, regions, and failover.">
              <Row>
                <KV label="Environment">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="PoC / Staging / Production"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="poc">PoC</SelectItem>
                      <SelectItem value="stg">Staging</SelectItem>
                      <SelectItem value="prd">Production</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
                <KV label="Failover Mode">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Manual / Automatic (multi-region)"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manual">Manual</SelectItem>
                      <SelectItem value="auto">Automatic (multi-region)</SelectItem>
                    </SelectContent>
                  </Select>
                </KV>
              </Row>
              <Row>
                <KV label="Regions"><Input placeholder="e.g., us-east, ca-central (hot/warm)"/></KV>
                <KV label="Hard Monthly Budget Cap (optional)"><Input type="number" placeholder="$"/></KV>
              </Row>
            </Section>
            <Section title="Danger Zone" icon={AlertTriangle} description="High-impact settings. Use with caution.">
              <div className="flex flex-wrap gap-3">
                <Button variant="destructive" className="rounded-2xl">Pause All Agents</Button>
                <Button variant="destructive" className="rounded-2xl">Purge Index & Rebuild</Button>
                <Button variant="destructive" className="rounded-2xl">Rotate Keys & Secrets</Button>
              </div>
            </Section>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}
