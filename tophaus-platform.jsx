import { useState } from "react";
import topHausLogo from "./TopHaus logo.png";

const C = {
  black: "#111111", charcoal: "#1A1A1A", dark: "#2C2C2C",
  text: "#1A1D24", text2: "#4A4F5C", text3: "#7A7F8C", muted: "#9CA0AB",
  border: "#D4D6DC", borderLight: "#E5E7EB",
  surface: "#F5F5F3", bg: "#FAFAF8", white: "#FFFFFF",
  red: "#B8352F", redMuted: "#D4605A", redBg: "rgba(184,53,47,0.06)",
  navy: "#1B2A4A", azure: "#2E5FA3", azureBg: "rgba(46,95,163,0.06)",
  green: "#2D6A4F", greenBg: "rgba(45,106,79,0.06)",
  gold: "#8B6914", goldBg: "rgba(139,105,20,0.06)",
};
const font = { serif: "'Noto Serif', Georgia, serif", sans: "'Public Sans', 'Helvetica Neue', Arial, sans-serif" };
const sp = (n) => n * 4;

const Logo = () => (
  <img src={topHausLogo} alt="TopHaus" style={{ height: 40, objectFit: "contain" }} />
);

const SectionLabel = ({ number, label }) => (
  <div style={{ fontFamily: font.sans, fontSize: 10, fontWeight: 500, color: C.text3, letterSpacing: 2, textTransform: "uppercase", marginBottom: sp(4), display: "flex", alignItems: "center", gap: sp(2) }}>
    {number && <span style={{ color: C.muted }}>{number} //</span>} {label}
  </div>
);
const Divider = ({ style = {} }) => <div style={{ height: 1, background: C.borderLight, ...style }}/>;
const Badge = ({ children, variant = "default" }) => {
  const m = { default:{c:C.text2,b:C.surface,s:C.border}, verified:{c:C.green,b:C.greenBg,s:C.green+"30"}, pending:{c:C.gold,b:C.goldBg,s:C.gold+"30"}, active:{c:C.azure,b:C.azureBg,s:C.azure+"30"}, rented:{c:C.azure,b:C.azureBg,s:C.azure+"30"}, available:{c:C.green,b:C.greenBg,s:C.green+"30"}, risk_low:{c:C.green,b:C.greenBg,s:C.green+"30"}, risk_mod:{c:C.gold,b:C.goldBg,s:C.gold+"30"}, premium:{c:C.azure,b:C.azureBg,s:C.azure+"30"}, featured:{c:C.red,b:C.redBg,s:C.red+"30"} };
  const s = m[variant]||m.default;
  return <span style={{ display:"inline-flex",alignItems:"center",gap:4,padding:`${sp(1)}px ${sp(3)}px`,fontSize:11,fontWeight:500,fontFamily:font.sans,letterSpacing:0.3,color:s.c,background:s.b,border:`1px solid ${s.s}`,borderRadius:2 }}>{children}</span>;
};
const Btn = ({ children, primary, danger, small, style={}, onClick }) => (
  <button onClick={onClick} style={{ padding:small?`${sp(1.5)}px ${sp(3)}px`:`${sp(2.5)}px ${sp(5)}px`, borderRadius:2, fontSize:small?11:13, fontWeight:500, border:primary?"none":`1px solid ${danger?C.redMuted:C.border}`, background:primary?C.charcoal:C.white, color:primary?C.white:danger?C.red:C.text2, cursor:"pointer", fontFamily:font.sans, letterSpacing:0.3, textTransform:"uppercase", transition:"all 0.15s", ...style }}>{children}</button>
);
const imgPool = [
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop",
];
let imgIdx = 0;
const getImg = () => imgPool[(imgIdx++) % imgPool.length];
const ImgPlaceholder = ({ w=260, h=180, style={}, seed }) => {
  const [src] = useState(() => seed != null ? imgPool[seed % imgPool.length] : getImg());
  const [err, setErr] = useState(false);
  return (
    <div style={{ width:w, height:h, background:C.surface, flexShrink:0, overflow:"hidden", border:`1px solid ${C.borderLight}`, position:"relative", ...style }}>
      {!err ? (
        <img src={src} alt="" onError={() => setErr(true)} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
      ) : (
        <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <svg width="32" height="32" fill="none" stroke={C.muted} strokeWidth="0.8" opacity="0.5"><rect x="4" y="4" width="24" height="24" rx="2"/><path d="M4 22l7-7 5 5 4-6 8 8"/><circle cx="20" cy="11" r="2.5"/></svg>
        </div>
      )}
    </div>
  );
};
const Avatar = ({ name, size=40 }) => { const ini=name.split(" ").map(n=>n[0]).join("").slice(0,2); return <div style={{ width:size,height:size,background:C.surface,border:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:font.sans,fontSize:size*0.3,fontWeight:500,color:C.text2,flexShrink:0 }}>{ini}</div>; };
const ScoreRing = ({ score, size=128 }) => { const r=(size-12)/2,ci=2*Math.PI*r,off=ci*(1-score/100),col=score>=85?C.green:score>=65?C.gold:C.red; return <div style={{position:"relative",width:size,height:size}}><svg width={size} height={size} style={{transform:"rotate(-90deg)"}}><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.borderLight} strokeWidth={4}/><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth={4} strokeDasharray={ci} strokeDashoffset={off}/></svg><div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}><div style={{fontFamily:font.serif,fontSize:36,color:col,lineHeight:1}}>{score}</div><div style={{fontFamily:font.sans,fontSize:10,color:C.text3,letterSpacing:1,marginTop:2}}>/ 100</div></div></div>; };
const ProgressBar = ({ value, label }) => <div style={{marginBottom:sp(4)}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:sp(1)}}><span style={{fontFamily:font.sans,fontSize:12,color:C.text2}}>{label}</span><span style={{fontFamily:font.sans,fontSize:12,fontWeight:600,color:C.text}}>{value}</span></div><div style={{height:3,background:C.borderLight}}><div style={{height:3,background:C.charcoal,width:`${value}%`,transition:"width 0.6s"}}/></div></div>;
const DataRow = ({ label, value }) => <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:`${sp(3)}px 0`,borderBottom:`1px solid ${C.borderLight}`}}><span style={{fontFamily:font.sans,fontSize:12,color:C.text3}}>{label}</span><span style={{fontFamily:font.sans,fontSize:13,fontWeight:500,color:C.text}}>{typeof value==="string"?value:value}</span></div>;
const Timestamp = ({ children }) => <span style={{fontFamily:font.sans,fontSize:10,color:C.muted,letterSpacing:0.5}}>{children}</span>;
const Panel = ({ children, style={} }) => <div style={{background:C.white,border:`1px solid ${C.borderLight}`,padding:sp(6),...style}}>{children}</div>;
const PageHeader = ({ title, subtitle }) => <div style={{marginBottom:sp(8)}}><h1 style={{fontFamily:font.serif,fontSize:28,color:C.charcoal,margin:0,lineHeight:1.15,fontWeight:400}}>{title}</h1>{subtitle&&<p style={{fontFamily:font.sans,fontSize:13,color:C.text3,margin:`${sp(2)}px 0 0`,lineHeight:1.5}}>{subtitle}</p>}</div>;
const Sidebar = ({ items, active, onNav, user }) => (
  <div style={{width:232,background:C.white,borderRight:`1px solid ${C.borderLight}`,display:"flex",flexDirection:"column",flexShrink:0,minHeight:"100vh"}}>
    <div style={{padding:`${sp(5)}px ${sp(5)}px ${sp(4)}px`}}><Logo/></div>
    <Divider/>
    {user.canSwitch&&<button onClick={user.onSwitch} style={{margin:`${sp(3)}px ${sp(4)}px`,padding:`${sp(2)}px ${sp(3)}px`,border:`1px solid ${C.border}`,background:C.white,fontFamily:font.sans,fontSize:11,color:C.text2,cursor:"pointer",letterSpacing:0.5,textTransform:"uppercase"}}>⇄ Switch to {user.role==="tenant"?"Landlord":"Tenant"}</button>}
    <nav style={{flex:1,padding:`${sp(2)}px 0`}}>
      {items.map(item=><div key={item.id} onClick={()=>onNav(item.id)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:`${sp(2.5)}px ${sp(5)}px`,cursor:"pointer",fontFamily:font.sans,fontSize:13,fontWeight:active===item.id?600:400,color:active===item.id?C.charcoal:C.text2,borderLeft:active===item.id?`2px solid ${C.red}`:"2px solid transparent",background:active===item.id?C.surface:"transparent",transition:"all 0.1s"}}><span>{item.label}</span>{item.badge>0&&<span style={{background:C.charcoal,color:C.white,fontSize:10,fontWeight:600,padding:"1px 6px",borderRadius:2,fontFamily:font.sans}}>{item.badge}</span>}</div>)}
    </nav>
    <Divider/>
    <div style={{padding:`${sp(4)}px ${sp(5)}px`,display:"flex",alignItems:"center",gap:sp(3)}}>
      <Avatar name={user.name} size={32}/>
      <div><div style={{fontFamily:font.sans,fontSize:12,fontWeight:500,color:C.text}}>{user.name}</div><div style={{fontFamily:font.sans,fontSize:10,color:C.text3,textTransform:"uppercase",letterSpacing:0.8}}>{user.role}</div></div>
    </div>
  </div>
);

const DashboardPage = () => {
  const leases = [
    { addr: "123 Main St, Luxembourg-Ville", tenant: "Sarah M.", rent: 1500, endDate: "Sept 2025", daysLeft: 167, paymentOk: true },
    { addr: "456 Park Ave, Kirchberg", tenant: "Michael C.", rent: 2800, endDate: "Dec 2025", daysLeft: 259, paymentOk: true },
  ];
  const pendingApps = [
    { addr: "321 Oak St, Gare", newCount: 3, topScore: 92 },
    { addr: "789 River Rd, Bonnevoie", newCount: 1, topScore: 85 },
  ];
  const listings = [
    { name: "Modern Downtown Apartment", addr: "123 Main St, Luxembourg-Ville", views: 47, apps: 2, days: 14, status: "Active" },
    { name: "Luxury Penthouse Suite", addr: "456 Park Ave, Kirchberg", views: 83, apps: 0, days: 3, status: "Active" },
    { name: "Riverside Apartment", addr: "789 River Rd, Bonnevoie", views: 12, apps: 1, days: 21, status: "Paused" },
    { name: "Cozy Studio Downtown", addr: "321 Oak St, Gare", views: 31, apps: 3, days: 8, status: "Active" },
  ];
  const activity = [
    { icon: "📄", text: "New application received for 321 Oak St", time: "2 hours ago" },
    { icon: "✍️", text: "Sarah M. signed the lease for 123 Main St", time: "Yesterday" },
    { icon: "🏠", text: "État des lieux completed — 456 Park Ave", time: "3 days ago" },
    { icon: "💬", text: "Message from Michael C. re: 456 Park Ave", time: "4 days ago" },
    { icon: "🛡️", text: "Insurance guarantee issued — Emma Schmidt", time: "5 days ago" },
    { icon: "💳", text: "Platform fee charged — €26.25 (1.75% of €1,500)", time: "Mar 1, 2024" },
  ];
  const stats = [
    { l: "Active listings", v: "4", sub: "2 with open applications", badge: null },
    { l: "Open applications", v: "6", sub: "4 new since last visit", badge: 4 },
    { l: "Active leases", v: "2", sub: "All payments up to date", badge: null },
    { l: "Monthly revenue", v: "€4,300", sub: "Across 2 active leases", badge: null },
  ];

  return <div>
    {/* Header */}
    <div style={{ marginBottom: sp(8) }}>
      <div style={{ fontFamily: font.sans, fontSize: 11, fontWeight: 600, color: C.azure, letterSpacing: 2, textTransform: "uppercase", marginBottom: sp(2) }}>Landlord Dashboard</div>
      <h1 style={{ fontFamily: font.serif, fontSize: 32, color: C.charcoal, margin: 0, lineHeight: 1.15, fontWeight: 400 }}>Good morning, Jean-Pierre</h1>
      <div style={{ marginTop: sp(4), padding: `${sp(3)}px ${sp(4)}px`, background: C.goldBg, border: `1px solid ${C.gold}40`, display: "flex", alignItems: "center", gap: sp(3), fontFamily: font.sans, fontSize: 12, color: C.gold }}>
        <span>⚠</span>
        <span>Your property at <strong>789 River Rd, Bonnevoie</strong> is pending verification. Expected: within 48h.</span>
      </div>
    </div>

    {/* Summary Stats Bar */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: sp(4), marginBottom: sp(8) }}>
      {stats.map((s, i) => <Panel key={i} style={{ padding: sp(5) }}>
        <div style={{ fontFamily: font.sans, fontSize: 10, fontWeight: 600, color: C.text3, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: sp(3) }}>{s.l}</div>
        <div style={{ display: "flex", alignItems: "center", gap: sp(2), marginBottom: sp(2) }}>
          <div style={{ fontFamily: font.serif, fontSize: 30, color: C.charcoal, lineHeight: 1 }}>{s.v}</div>
          {s.badge && <span style={{ background: C.charcoal, color: C.white, fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 2, fontFamily: font.sans }}>{s.badge} new</span>}
        </div>
        <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>{s.sub}</div>
      </Panel>)}
    </div>

    {/* Active Leases + Applications Blocks */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: sp(4), marginBottom: sp(6) }}>
      <Panel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
          <SectionLabel label="Active Leases" />
          <button style={{ background: "none", border: "none", fontFamily: font.sans, fontSize: 11, color: C.azure, cursor: "pointer" }}>View all leases →</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: sp(3) }}>
          {leases.map((l, i) => <div key={i} style={{ border: `1px solid ${C.borderLight}`, padding: sp(4) }}>
            <div style={{ display: "flex", gap: sp(3), marginBottom: sp(3) }}>
              <ImgPlaceholder w={48} h={36} seed={i} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: font.sans, fontSize: 12, fontWeight: 500, color: C.charcoal }}>{l.addr}</div>
                <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>Tenant: {l.tenant}</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: font.sans, fontSize: 13, fontWeight: 600, color: C.charcoal }}>€{l.rent.toLocaleString()}/mo</div>
                <div style={{ fontFamily: font.sans, fontSize: 10, color: C.text3 }}>Ends {l.endDate} · {l.daysLeft} days</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: sp(2) }}>
                <Badge variant="verified">✓ Up to date</Badge>
                <Btn small>View lease</Btn>
              </div>
            </div>
          </div>)}
        </div>
      </Panel>

      <Panel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
          <SectionLabel label="Pending Applications" />
          <button style={{ background: "none", border: "none", fontFamily: font.sans, fontSize: 11, color: C.azure, cursor: "pointer" }}>View all →</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: sp(3) }}>
          {pendingApps.map((a, i) => <div key={i} style={{ border: `1px solid ${C.borderLight}`, padding: sp(4) }}>
            <div style={{ display: "flex", gap: sp(3), marginBottom: sp(3) }}>
              <ImgPlaceholder w={48} h={36} seed={i + 3} />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: font.sans, fontSize: 12, fontWeight: 500, color: C.charcoal }}>{a.addr}</div>
                <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>{a.newCount} new applicant{a.newCount > 1 ? "s" : ""}</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>
                Top applicant: <span style={{ color: a.topScore >= 85 ? C.green : C.gold, fontWeight: 600 }}>{a.topScore}/100</span>
              </div>
              <Btn primary small>Review applications</Btn>
            </div>
          </div>)}
        </div>
      </Panel>
    </div>

    {/* Listings Performance Table */}
    <Panel style={{ marginBottom: sp(6) }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
        <SectionLabel label="Listings Performance" />
        <Btn primary small>+ Create new listing</Btn>
      </div>
      <Divider style={{ marginBottom: sp(4) }} />
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: font.sans, fontSize: 12 }}>
        <thead><tr style={{ borderBottom: `1px solid ${C.border}` }}>
          {["Address", "Views this week", "Applications", "Days listed", "Status", "Actions"].map(h =>
            <th key={h} style={{ textAlign: "left", padding: `${sp(2)}px ${sp(2)}px`, fontSize: 10, fontWeight: 500, color: C.text3, letterSpacing: 1, textTransform: "uppercase" }}>{h}</th>
          )}
        </tr></thead>
        <tbody>{listings.map((l, i) => <tr key={i} style={{ borderBottom: i < listings.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
          <td style={{ padding: `${sp(3)}px ${sp(2)}px` }}>
            <div style={{ fontWeight: 500, color: C.text }}>{l.name}</div>
            <div style={{ fontSize: 10, color: C.text3 }}>{l.addr}</div>
          </td>
          <td style={{ padding: `${sp(3)}px ${sp(2)}px`, color: C.text }}>{l.views}</td>
          <td style={{ padding: `${sp(3)}px ${sp(2)}px`, color: C.text }}>{l.apps}</td>
          <td style={{ padding: `${sp(3)}px ${sp(2)}px`, color: C.text3 }}>{l.days}d</td>
          <td style={{ padding: `${sp(3)}px ${sp(2)}px` }}>
            <Badge variant={l.status === "Active" ? "active" : "default"}>{l.status}</Badge>
          </td>
          <td style={{ padding: `${sp(3)}px ${sp(2)}px` }}>
            <div style={{ display: "flex", gap: sp(2) }}>
              <Btn small>Edit</Btn>
              <Btn small>{l.status === "Active" ? "Pause" : "Activate"}</Btn>
            </div>
          </td>
        </tr>)}</tbody>
      </table>
    </Panel>

    {/* Activity Feed */}
    <Panel style={{ marginBottom: sp(6) }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
        <SectionLabel label="Activity Feed" />
        <button style={{ background: "none", border: "none", fontFamily: font.sans, fontSize: 11, color: C.azure, cursor: "pointer" }}>View all →</button>
      </div>
      {activity.map((a, i) => <div key={i} style={{ display: "flex", gap: sp(3), padding: `${sp(3)}px 0`, borderBottom: i < activity.length - 1 ? `1px solid ${C.borderLight}` : "none", alignItems: "flex-start" }}>
        <span style={{ fontSize: 15, lineHeight: 1.4, flexShrink: 0 }}>{a.icon}</span>
        <div style={{ flex: 1, fontFamily: font.sans, fontSize: 12, color: C.text, lineHeight: 1.5 }}>{a.text}</div>
        <Timestamp>{a.time}</Timestamp>
      </div>)}
    </Panel>

    {/* Quick Actions Bar */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: sp(3) }}>
      {[{ label: "Create listing", icon: "+" }, { label: "Review applications", icon: "👥" }, { label: "Start état des lieux", icon: "🏠" }, { label: "Download invoices", icon: "⬇" }].map((a, i) =>
        <Btn key={i} style={{ padding: `${sp(4)}px`, display: "flex", flexDirection: "column", gap: sp(2), alignItems: "center", justifyContent: "center", width: "100%", height: 80 }}>
          <span style={{ fontSize: 20 }}>{a.icon}</span>
          <span style={{ fontFamily: font.sans, fontSize: 11, color: C.text2 }}>{a.label}</span>
        </Btn>
      )}
    </div>
  </div>;
};

const RequestsPage = () => {
  const listing = { addr: "321 Oak St, Gare, Luxembourg-Ville", price: 950, daysListed: 12, views: 147, status: "Active" };
  const FILTER_TABS = ["All", "New", "Shortlisted", "Invited to visit", "Offer sent", "Rejected"];
  const SORT_OPTIONS = ["Newest", "Highest score", "Lowest score", "Income (highest)"];
  const FLAGS = { LU: "🇱🇺", PT: "🇵🇹", DE: "🇩🇪", ES: "🇪🇸", FR: "🇫🇷" };

  const [activeTab, setActiveTab] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");
  const [offerSentTo, setOfferSentTo] = useState(null);
  const [withdrawConfirm, setWithdrawConfirm] = useState(false);
  const [reqs, setReqs] = useState([
    { name: "Emma Schmidt", job: "Senior Software Engineer", company: "TechCorp GmbH", score: 92, confidence: "High", verifiedMonths: 36, countries: ["LU", "PT"], insurance: "Premium", incomeBand: "€4,500–€5,500/mo", ratio: "28%", risk: "Very Low Risk", riskV: "risk_low", applied: "2 hours ago", status: "New", msg: "I am very interested in this property and have been looking for a quiet place near..." },
    { name: "James Wilson", job: "Marketing Manager", company: "AdVenture Agency", score: 85, confidence: "High", verifiedMonths: 18, countries: ["DE"], insurance: "Plus", incomeBand: "€3,500–€4,500/mo", ratio: "32%", risk: "Low Risk", riskV: "risk_low", applied: "1 day ago", status: "Shortlisted", msg: "Your apartment looks perfect for my needs. I have a stable CDI contract and..." },
    { name: "Sofia Martinez", job: "Freelance Designer", company: "Self-employed", score: 73, confidence: "Medium", verifiedMonths: 12, countries: ["ES"], insurance: "Basic", incomeBand: "€2,800–€3,500/mo", ratio: "35%", risk: "Moderate Risk", riskV: "risk_mod", applied: "2 days ago", status: "New", msg: "I am relocating from Madrid for a 12-month contract and need a furnished..." },
  ]);

  const updateStatus = (i, s) => setReqs(p => p.map((r, idx) => idx === i ? { ...r, status: s } : r));
  const sendOffer = (i) => { setOfferSentTo(i); updateStatus(i, "Offer sent"); };
  const withdrawOffer = () => { updateStatus(offerSentTo, "Shortlisted"); setOfferSentTo(null); setWithdrawConfirm(false); };

  const filtered = reqs.filter(r => activeTab === "All" || r.status === activeTab);
  const offerApplicant = offerSentTo !== null ? reqs[offerSentTo] : null;
  const anyOfferSent = offerSentTo !== null;

  return <div>
    {/* Page Header */}
    <div style={{ display: "flex", gap: sp(5), alignItems: "flex-start", marginBottom: sp(8), padding: sp(6), background: C.white, border: `1px solid ${C.borderLight}` }}>
      <ImgPlaceholder w={88} h={64} seed={3} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: font.sans, fontSize: 10, fontWeight: 600, color: C.azure, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: sp(1) }}>Tenant Pipeline</div>
        <div style={{ fontFamily: font.serif, fontSize: 20, color: C.charcoal, marginBottom: sp(1) }}>{listing.addr}</div>
        <div style={{ fontFamily: font.serif, fontSize: 16, color: C.navy }}>€{listing.price}/month</div>
      </div>
      <div style={{ display: "flex", gap: sp(8), alignItems: "center" }}>
        {[{ l: "Days listed", v: listing.daysListed }, { l: "Views", v: listing.views }, { l: "Applicants", v: reqs.length }].map((s, i) =>
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: font.serif, fontSize: 24, color: C.charcoal, lineHeight: 1 }}>{s.v}</div>
            <div style={{ fontFamily: font.sans, fontSize: 10, color: C.text3, letterSpacing: 0.8, textTransform: "uppercase", marginTop: 3 }}>{s.l}</div>
          </div>
        )}
        <Badge variant="active">{listing.status}</Badge>
      </div>
    </div>

    {/* Offer Sent Banner */}
    {offerApplicant && <div style={{ background: C.navy, color: C.white, padding: `${sp(4)}px ${sp(6)}px`, marginBottom: sp(6), display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontFamily: font.sans, fontSize: 13, fontWeight: 600, marginBottom: 3 }}>You've sent a lease offer to {offerApplicant.name.split(" ")[0]}. Offer expires in 7 days.</div>
        <div style={{ fontFamily: font.sans, fontSize: 11, color: "rgba(255,255,255,0.6)" }}>Other shortlisted applicants are kept in reserve in case the offer is not accepted.</div>
      </div>
      {!withdrawConfirm
        ? <Btn small onClick={() => setWithdrawConfirm(true)} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.35)", color: C.white }}>Withdraw offer</Btn>
        : <div style={{ display: "flex", gap: sp(2), alignItems: "center" }}>
            <span style={{ fontFamily: font.sans, fontSize: 11, color: "rgba(255,255,255,0.7)" }}>Sure?</span>
            <Btn small danger onClick={withdrawOffer}>Yes, withdraw</Btn>
            <Btn small onClick={() => setWithdrawConfirm(false)}>Cancel</Btn>
          </div>
      }
    </div>}

    {/* Filter Bar */}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(5) }}>
      <div style={{ display: "flex", borderBottom: `1px solid ${C.borderLight}` }}>
        {FILTER_TABS.map(tab => {
          const count = tab === "All" ? reqs.length : reqs.filter(r => r.status === tab).length;
          return <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: `${sp(2.5)}px ${sp(4)}px`, border: "none", borderBottom: activeTab === tab ? `2px solid ${C.charcoal}` : "2px solid transparent", background: "transparent", fontFamily: font.sans, fontSize: 12, fontWeight: activeTab === tab ? 600 : 400, color: activeTab === tab ? C.charcoal : C.text3, cursor: "pointer", marginBottom: -1, whiteSpace: "nowrap" }}>
            {tab}{count > 0 ? <span style={{ background: activeTab === tab ? C.charcoal : C.surface, color: activeTab === tab ? C.white : C.text3, fontSize: 10, padding: "1px 5px", borderRadius: 2, marginLeft: 4 }}>{count}</span> : null}
          </button>;
        })}
      </div>
      <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: `${sp(2)}px ${sp(3)}px`, border: `1px solid ${C.border}`, fontFamily: font.sans, fontSize: 12, background: C.white, color: C.text2 }}>
        {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>

    {/* Cards / Empty State */}
    {filtered.length === 0
      ? <Panel style={{ textAlign: "center", padding: sp(12) }}>
          <div style={{ fontFamily: font.serif, fontSize: 18, color: C.text2, marginBottom: sp(3) }}>No applications yet</div>
          <div style={{ fontFamily: font.sans, fontSize: 12, color: C.text3, marginBottom: sp(5) }}>Share your listing link to attract tenants</div>
          <div style={{ display: "flex", gap: sp(3), justifyContent: "center" }}>
            <Btn>Copy listing link</Btn>
            <Btn style={{ color: C.muted, borderColor: C.borderLight, pointerEvents: "none", opacity: 0.5 }}>Boost visibility (coming soon)</Btn>
          </div>
        </Panel>
      : <div style={{ display: "flex", flexDirection: "column", gap: sp(4) }}>
          {filtered.map((r, i) => {
            const realIdx = reqs.indexOf(r);
            const isOfferSent = offerSentTo === realIdx;
            return <Panel key={i} style={{ opacity: r.status === "Rejected" ? 0.55 : 1, transition: "opacity 0.3s" }}>
              <div style={{ display: "grid", gridTemplateColumns: "272px 1fr 256px", gap: sp(6) }}>

                {/* Left: Passport Summary */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: sp(3), marginBottom: sp(4) }}>
                    <Avatar name={r.name} size={44} />
                    <div>
                      <div style={{ fontFamily: font.serif, fontSize: 16, color: C.charcoal }}>{r.name}</div>
                      <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>{r.job} · {r.company}</div>
                    </div>
                  </div>
                  <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, padding: sp(4), marginBottom: sp(3) }}>
                    <SectionLabel label="Rental Passport" />
                    <div style={{ fontFamily: font.serif, fontSize: 36, color: r.score >= 85 ? C.green : r.score >= 70 ? C.gold : C.red, lineHeight: 1 }}>{r.score}</div>
                    <div style={{ fontFamily: font.sans, fontSize: 10, color: C.text3, marginTop: 3 }}>
                      Out of 100 · Confidence: <span style={{ color: r.confidence === "High" ? C.green : r.confidence === "Medium" ? C.gold : C.red, fontWeight: 600 }}>{r.confidence}</span>
                    </div>
                    <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text2, marginTop: sp(2) }}>
                      {r.verifiedMonths} months verified · {r.countries.map(c => FLAGS[c] || c).join(" ")}
                    </div>
                  </div>
                  <Btn small style={{ width: "100%" }}>View full Passport</Btn>
                </div>

                {/* Middle: Applicant Info */}
                <div>
                  <SectionLabel label="Applying For" />
                  <div style={{ display: "flex", gap: sp(3), alignItems: "center", marginBottom: sp(4) }}>
                    <ImgPlaceholder w={52} h={40} seed={realIdx + 2} />
                    <div>
                      <div style={{ fontFamily: font.sans, fontSize: 13, fontWeight: 500, color: C.charcoal }}>Cozy Studio Downtown</div>
                      <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>{listing.addr}</div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: sp(3), marginBottom: sp(3) }}>
                    {[{ l: "Income band", v: r.incomeBand }, { l: "Rent-to-income", v: r.ratio }].map(({ l, v }) =>
                      <div key={l} style={{ padding: sp(3), border: `1px solid ${C.borderLight}`, fontFamily: font.sans, fontSize: 12 }}>
                        <div style={{ color: C.text3, fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 3 }}>{l}</div>
                        <div style={{ fontWeight: 500, color: C.text }}>{v}</div>
                      </div>
                    )}
                  </div>
                  <div style={{ padding: sp(3), border: `1px solid ${C.borderLight}`, fontFamily: font.sans, fontSize: 12, marginBottom: sp(2) }}>
                    <div style={{ color: C.text3, fontSize: 10, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: sp(1) }}>Cover message</div>
                    <div style={{ color: C.text2, fontStyle: "italic" }}>"{r.msg}"</div>
                  </div>
                  <div style={{ fontFamily: font.sans, fontSize: 10, color: C.muted }}>Applied {r.applied}</div>
                </div>

                {/* Right: Actions */}
                <div>
                  <SectionLabel label="Actions" />
                  <div style={{ marginBottom: sp(4) }}>
                    <div style={{ fontFamily: font.sans, fontSize: 10, color: C.text3, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: sp(1) }}>Status</div>
                    <select value={r.status} onChange={e => updateStatus(realIdx, e.target.value)} style={{ width: "100%", padding: `${sp(2)}px ${sp(3)}px`, border: `1px solid ${C.border}`, fontFamily: font.sans, fontSize: 12, background: C.white, color: C.text }}>
                      {["New", "Shortlisted", "Invited to visit", "Rejected"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <DataRow label="Risk" value={<Badge variant={r.riskV}>{r.risk}</Badge>} />
                  <DataRow label="Insurance" value={<Badge variant="premium">{r.insurance}</Badge>} />
                  <div style={{ marginTop: sp(4), display: "flex", flexDirection: "column", gap: sp(2) }}>
                    <Btn small style={{ width: "100%" }}>Send message</Btn>
                    {isOfferSent
                      ? <div style={{ padding: `${sp(2)}px ${sp(3)}px`, background: C.azureBg, border: `1px solid ${C.azure}30`, fontFamily: font.sans, fontSize: 11, color: C.azure, textAlign: "center" }}>Offer sent</div>
                      : <Btn primary small style={{ width: "100%", opacity: anyOfferSent ? 0.4 : 1, pointerEvents: anyOfferSent ? "none" : "auto" }} onClick={() => sendOffer(realIdx)}>
                          {anyOfferSent ? "Offer already sent" : "Offer lease"}
                        </Btn>
                    }
                  </div>
                </div>

              </div>
            </Panel>;
          })}
        </div>
    }
  </div>;
};

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("bank");
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [shareExpiry, setShareExpiry] = useState("30 days");

  const score = 742;
  const scorePct = (score - 300) / (850 - 300);
  const tier = score >= 750 ? "Excellent" : score >= 650 ? "Good" : score >= 550 ? "Fair" : "Building";
  const tierColor = score >= 750 ? C.green : score >= 650 ? C.gold : C.red;
  const confidence = "High";

  const breakdown = [
    { label: "Payment consistency", value: 94 },
    { label: "Tenancy duration", value: 88 },
    { label: "Payment-to-income ratio", value: 81 },
    { label: "Deposit claim history", value: 100 },
    { label: "Employment stability", value: 76 },
  ];
  const banks = [
    { name: "BGL BNP Paribas", country: "Luxembourg 🇱🇺", last4: "4821" },
    { name: "ING Luxembourg", country: "Luxembourg 🇱🇺", last4: "3307" },
  ];
  const payments = [
    { month: "Mar 2024", amount: "€1,200", recipient: "Landlord, Bonnevoie", status: "On time" },
    { month: "Feb 2024", amount: "€1,200", recipient: "Landlord, Bonnevoie", status: "On time" },
    { month: "Jan 2024", amount: "€1,200", recipient: "Landlord, Bonnevoie", status: "On time" },
    { month: "Dec 2023", amount: "€1,150", recipient: "Landlord, Limpertsberg", status: "On time" },
    { month: "Nov 2023", amount: "€1,150", recipient: "Landlord, Limpertsberg", status: "On time" },
  ];
  const docs = [
    { name: "ID Document", country: "Luxembourg", period: "—", status: "Verified", uploaded: "Feb 15, 2024" },
    { name: "Proof of Income", country: "Luxembourg", period: "2023–2024", status: "Verified", uploaded: "Feb 20, 2024" },
    { name: "Employment Contract", country: "Luxembourg", period: "2022–present", status: "Verified", uploaded: "Feb 20, 2024" },
    { name: "Previous Tenancy Reference", country: "Portugal", period: "2020–2022", status: "Verified", uploaded: "Mar 1, 2024" },
    { name: "Bank Statements", country: "Luxembourg", period: "Jan–Mar 2024", status: "Pending", uploaded: "Mar 10, 2024" },
  ];
  const timeline = [
    { city: "Luxembourg-Ville", duration: "Jan 2022 – present", months: 27, band: "€1,100–€1,300/mo", source: "Bank" },
    { city: "Lisbon", duration: "Jun 2020 – Dec 2021", months: 18, band: "€800–€1,000/mo", source: "Document" },
    { city: "Madrid", duration: "Sep 2018 – Apr 2020", months: 20, band: "€700–€900/mo", source: "Document" },
  ];

  // Score ring (300–850 scale)
  const sz = 140, rr = (sz - 12) / 2, circ = 2 * Math.PI * rr;

  return <div>
    {/* Page Header */}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: sp(8) }}>
      <div>
        <div style={{ fontFamily: font.sans, fontSize: 10, fontWeight: 600, color: C.azure, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: sp(2) }}>Tenant</div>
        <h1 style={{ fontFamily: font.serif, fontSize: 28, color: C.charcoal, margin: 0, lineHeight: 1.15, fontWeight: 400 }}>Your Rental Passport</h1>
        <p style={{ fontFamily: font.sans, fontSize: 13, color: C.text3, margin: `${sp(2)}px 0 0`, lineHeight: 1.5 }}>A verified record of your rental history — portable across the EU.</p>
        <div style={{ fontFamily: font.sans, fontSize: 11, color: C.muted, marginTop: sp(2) }}>Last updated: 10 March 2024</div>
      </div>
      <Btn primary onClick={() => setShareOpen(v => !v)}>Share my Passport</Btn>
    </div>

    {/* Score Card */}
    <Panel style={{ marginBottom: sp(6) }}>
      <div style={{ display: "flex", gap: sp(8), alignItems: "flex-start" }}>
        <div style={{ position: "relative", width: sz, height: sz, flexShrink: 0 }}>
          <svg width={sz} height={sz} style={{ transform: "rotate(-90deg)" }}>
            <circle cx={sz/2} cy={sz/2} r={rr} fill="none" stroke={C.borderLight} strokeWidth={6} />
            <circle cx={sz/2} cy={sz/2} r={rr} fill="none" stroke={tierColor} strokeWidth={6} strokeDasharray={circ} strokeDashoffset={circ * (1 - scorePct)} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: font.serif, fontSize: 32, color: tierColor, lineHeight: 1 }}>{score}</div>
            <div style={{ fontFamily: font.sans, fontSize: 9, color: C.text3, letterSpacing: 1, marginTop: 3 }}>/ 850</div>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: sp(3), marginBottom: sp(3) }}>
            <div style={{ fontFamily: font.serif, fontSize: 22, color: tierColor }}>{tier}</div>
            <Badge variant={score >= 750 ? "verified" : "pending"}>Confidence: {confidence}</Badge>
          </div>
          <div style={{ fontFamily: font.sans, fontSize: 12, color: C.text3, marginBottom: sp(4), lineHeight: 1.5 }}>
            Scale: 300–850 · Based on {payments.length + 31} months of verified data · {banks.length} connected banks
          </div>
          <button onClick={() => setBreakdownOpen(v => !v)} style={{ background: "none", border: "none", fontFamily: font.sans, fontSize: 12, color: C.azure, cursor: "pointer", padding: 0 }}>
            {breakdownOpen ? "▲ Hide score breakdown" : "▼ Show score breakdown"}
          </button>
          {breakdownOpen && <div style={{ marginTop: sp(4) }}>
            {breakdown.map(({ label, value }) => <ProgressBar key={label} label={label} value={value} />)}
          </div>}
        </div>
      </div>
    </Panel>

    {/* Shareable Passport Card */}
    {shareOpen && <Panel style={{ marginBottom: sp(6), border: `1px solid ${C.azure}40`, background: C.azureBg }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
        <SectionLabel label="Shareable Passport Card" />
        <button onClick={() => setShareOpen(false)} style={{ background: "none", border: "none", fontFamily: font.sans, fontSize: 11, color: C.text3, cursor: "pointer" }}>✕ Close</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: sp(6) }}>
        <div style={{ background: C.white, border: `1px solid ${C.borderLight}`, padding: sp(5) }}>
          <div style={{ fontFamily: font.sans, fontSize: 9, color: C.text3, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: sp(3) }}>Landlord view — Preview</div>
          <div style={{ display: "flex", gap: sp(3), alignItems: "center", marginBottom: sp(4) }}>
            <Avatar name="Emma Schmidt" size={36} />
            <div>
              <div style={{ fontFamily: font.serif, fontSize: 14, color: C.charcoal }}>Emma S.</div>
              <div style={{ fontFamily: font.sans, fontSize: 10, color: C.text3 }}>Rental Passport · TopHaus verified</div>
            </div>
          </div>
          {[["Score", `${score} / 850 — ${tier}`], ["Confidence", confidence], ["Verified history", "36 months"], ["Countries", "🇱🇺 🇵🇹 🇪🇸"], ["Last updated", "March 2024"]].map(([l, v]) =>
            <DataRow key={l} label={l} value={v} />
          )}
          <div style={{ fontFamily: font.sans, fontSize: 9, color: C.muted, marginTop: sp(3) }}>Does not include: bank data, exact amounts, landlord names.</div>
        </div>
        <div>
          <div style={{ fontFamily: font.sans, fontSize: 12, color: C.text3, marginBottom: sp(4), lineHeight: 1.6 }}>Generate a read-only link to share your Passport with a landlord. Raw bank data and exact amounts are never exposed.</div>
          <div style={{ fontFamily: font.sans, fontSize: 10, color: C.text3, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: sp(1) }}>Link expiry</div>
          <select value={shareExpiry} onChange={e => setShareExpiry(e.target.value)} style={{ width: "100%", padding: `${sp(2)}px ${sp(3)}px`, border: `1px solid ${C.border}`, fontFamily: font.sans, fontSize: 12, background: C.white, color: C.text, marginBottom: sp(4) }}>
            {["7 days", "30 days", "Permanent"].map(o => <option key={o}>{o}</option>)}
          </select>
          <div style={{ display: "flex", gap: sp(2) }}>
            <Btn primary small style={{ flex: 1 }}>Copy share link</Btn>
            <Btn small style={{ flex: 1 }}>Export PDF</Btn>
          </div>
        </div>
      </div>
    </Panel>}

    {/* Tabs */}
    <div style={{ borderBottom: `1px solid ${C.borderLight}`, marginBottom: sp(6) }}>
      <div style={{ display: "flex" }}>
        {[{ id: "bank", label: "Bank-Verified History" }, { id: "docs", label: "Document-Verified History" }, { id: "timeline", label: "History Timeline" }].map(t =>
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ padding: `${sp(2.5)}px ${sp(5)}px`, border: "none", borderBottom: activeTab === t.id ? `2px solid ${C.charcoal}` : "2px solid transparent", background: "transparent", fontFamily: font.sans, fontSize: 12, fontWeight: activeTab === t.id ? 600 : 400, color: activeTab === t.id ? C.charcoal : C.text3, cursor: "pointer", marginBottom: -1, whiteSpace: "nowrap" }}>{t.label}</button>
        )}
      </div>
    </div>

    {/* Tab 1: Bank-Verified History */}
    {activeTab === "bank" && <div>
      <Panel style={{ marginBottom: sp(4) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
          <SectionLabel label="Connected Banks" />
          <Btn primary small>Connect another bank</Btn>
        </div>
        {banks.map((b, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: sp(4), padding: `${sp(3)}px 0`, borderBottom: i < banks.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
          <div style={{ width: 36, height: 36, background: C.surface, border: `1px solid ${C.borderLight}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font.sans, fontSize: 11, fontWeight: 600, color: C.text2 }}>{b.name[0]}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: font.sans, fontSize: 13, fontWeight: 500, color: C.text }}>{b.name}</div>
            <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>{b.country} · ···· {b.last4}</div>
          </div>
          <Badge variant="verified">Connected</Badge>
          <button style={{ background: "none", border: "none", fontFamily: font.sans, fontSize: 11, color: C.red, cursor: "pointer" }}>Disconnect</button>
        </div>)}
        <div style={{ marginTop: sp(4), padding: `${sp(3)}px ${sp(4)}px`, background: C.surface, border: `1px solid ${C.borderLight}`, fontFamily: font.sans, fontSize: 11, color: C.text3, lineHeight: 1.5 }}>
          🔒 Retrieved via PSD2 Open Banking. Your bank credentials are never stored by TopHaus.
        </div>
      </Panel>
      <Panel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
          <SectionLabel label="Verified Rent Payments" />
          <div style={{ background: C.greenBg, border: `1px solid ${C.green}30`, padding: `${sp(1.5)}px ${sp(3)}px`, fontFamily: font.sans, fontSize: 11, color: C.green, fontWeight: 500 }}>36 months uninterrupted ●</div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: font.sans, fontSize: 12 }}>
          <thead><tr style={{ borderBottom: `1px solid ${C.border}` }}>
            {["Month", "Amount", "Recipient", "Status"].map(h => <th key={h} style={{ textAlign: "left", padding: `${sp(2)}px 0`, fontSize: 10, fontWeight: 500, color: C.text3, letterSpacing: 1, textTransform: "uppercase" }}>{h}</th>)}
          </tr></thead>
          <tbody>{payments.map((p, i) => <tr key={i} style={{ borderBottom: `1px solid ${C.borderLight}` }}>
            <td style={{ padding: `${sp(3)}px 0`, color: C.text }}>{p.month}</td>
            <td style={{ padding: `${sp(3)}px 0`, fontWeight: 500, color: C.text }}>{p.amount}</td>
            <td style={{ padding: `${sp(3)}px 0`, color: C.text3 }}>{p.recipient}</td>
            <td style={{ padding: `${sp(3)}px 0` }}><Badge variant="verified">{p.status}</Badge></td>
          </tr>)}</tbody>
        </table>
      </Panel>
    </div>}

    {/* Tab 2: Document-Verified History */}
    {activeTab === "docs" && <Panel>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(4) }}>
        <SectionLabel label="Uploaded Documents" />
        <Btn primary small>Upload document</Btn>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: font.sans, fontSize: 12 }}>
        <thead><tr style={{ borderBottom: `1px solid ${C.border}` }}>
          {["Document", "Country", "Period", "Uploaded", "Status"].map(h => <th key={h} style={{ textAlign: "left", padding: `${sp(2)}px 0`, fontSize: 10, fontWeight: 500, color: C.text3, letterSpacing: 1, textTransform: "uppercase" }}>{h}</th>)}
        </tr></thead>
        <tbody>{docs.map((d, i) => <tr key={i} style={{ borderBottom: `1px solid ${C.borderLight}` }}>
          <td style={{ padding: `${sp(3)}px 0`, fontWeight: 500, color: C.text }}>{d.name}</td>
          <td style={{ padding: `${sp(3)}px 0`, color: C.text3 }}>{d.country}</td>
          <td style={{ padding: `${sp(3)}px 0`, color: C.text3 }}>{d.period}</td>
          <td style={{ padding: `${sp(3)}px 0`, color: C.text3 }}>{d.uploaded}</td>
          <td style={{ padding: `${sp(3)}px 0` }}><Badge variant={d.status === "Verified" ? "verified" : "pending"}>{d.status}</Badge></td>
        </tr>)}</tbody>
      </table>
    </Panel>}

    {/* Tab 3: History Timeline */}
    {activeTab === "timeline" && <Panel>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sp(2) }}>
        <SectionLabel label="Rental History Timeline" />
        <span style={{ fontFamily: font.sans, fontSize: 13 }}>🇱🇺 🇵🇹 🇪🇸</span>
      </div>
      <div style={{ display: "flex", gap: sp(4), fontFamily: font.sans, fontSize: 11, color: C.text3, marginBottom: sp(5) }}>
        <span style={{ display: "flex", alignItems: "center", gap: sp(1) }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: C.green, display: "inline-block" }} /> Bank-verified</span>
        <span style={{ display: "flex", alignItems: "center", gap: sp(1) }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: C.azure, display: "inline-block" }} /> Document-verified</span>
      </div>
      <div style={{ position: "relative", paddingLeft: sp(8) }}>
        <div style={{ position: "absolute", left: sp(3), top: 8, bottom: 8, width: 2, background: C.borderLight }} />
        {timeline.map((t, i) => <div key={i} style={{ position: "relative", marginBottom: i < timeline.length - 1 ? sp(5) : 0 }}>
          <div style={{ position: "absolute", left: -sp(5) + 1, top: 8, width: 10, height: 10, borderRadius: "50%", background: t.source === "Bank" ? C.green : C.azure, border: `2px solid ${C.bg}` }} />
          <div style={{ background: C.surface, border: `1px solid ${C.borderLight}`, padding: sp(4) }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: sp(2) }}>
              <div style={{ fontFamily: font.serif, fontSize: 15, color: C.charcoal }}>{t.city}</div>
              <Badge variant={t.source === "Bank" ? "verified" : "active"}>{t.source}-verified</Badge>
            </div>
            <div style={{ fontFamily: font.sans, fontSize: 12, color: C.text3, marginBottom: 2 }}>{t.duration} · {t.months} months</div>
            <div style={{ fontFamily: font.sans, fontSize: 12, color: C.text2 }}>Rent band: {t.band}</div>
          </div>
        </div>)}
      </div>
    </Panel>}

    {/* Data & Privacy */}
    <Panel style={{ marginTop: sp(6), background: C.surface }}>
      <button onClick={() => setPrivacyOpen(v => !v)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", padding: 0, marginBottom: privacyOpen ? sp(4) : 0 }}>
        <SectionLabel label="Data & Privacy" />
        <span style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>{privacyOpen ? "▲" : "▼"}</span>
      </button>
      {privacyOpen && <div>
        <Divider style={{ marginBottom: sp(4) }} />
        <div style={{ fontFamily: font.sans, fontSize: 12, color: C.text2, lineHeight: 1.6, marginBottom: sp(4) }}>
          <strong>What data is stored?</strong> TopHaus stores anonymised payment records retrieved via PSD2. Raw bank statements and exact amounts are processed in-memory and never persisted. Document uploads are encrypted at rest (AES-256) and accessible only to you and our KYC team during verification.
        </div>
        <div style={{ marginBottom: sp(5) }}>
          <div style={{ fontFamily: font.sans, fontSize: 10, fontWeight: 600, color: C.text3, letterSpacing: 1, textTransform: "uppercase", marginBottom: sp(3) }}>Revoke bank access</div>
          {banks.map((b, i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: `${sp(2)}px 0`, borderBottom: i < banks.length - 1 ? `1px solid ${C.borderLight}` : "none" }}>
            <span style={{ fontFamily: font.sans, fontSize: 12, color: C.text }}>{b.name} · ···· {b.last4}</span>
            <Btn danger small>Revoke</Btn>
          </div>)}
        </div>
        <Btn danger>Delete my Passport data → GDPR Data Centre</Btn>
      </div>}
    </Panel>
  </div>;
};

const BrowsePage = () => {
  const apts=[{name:"Modern Downtown Apartment",addr:"123 Main St, Luxembourg-Ville",beds:2,baths:1,sqm:75,price:1500,owner:"Jean-Pierre D.",rating:4.8,reviews:24,featured:true},{name:"Luxury Penthouse Suite",addr:"456 Park Ave, Kirchberg",beds:3,baths:2,sqm:120,price:2800,owner:"Sarah M.",rating:5.0,reviews:18,featured:false},{name:"Cozy Studio Downtown",addr:"321 Oak St, Gare",beds:0,baths:1,sqm:34,price:950,owner:"Anna S.",rating:4.5,reviews:12,featured:true},{name:"Riverside Apartment",addr:"789 River Rd, Bonnevoie",beds:2,baths:1,sqm:82,price:1200,owner:"Marc L.",rating:4.7,reviews:8,featured:false}];
  return <div>
    <PageHeader title="Browse Apartments" subtitle="Find available properties from verified landlords."/>
    <Panel style={{padding:sp(4),marginBottom:sp(6)}}><div style={{display:"flex",gap:sp(3),alignItems:"center"}}><input placeholder="Search by location..." style={{flex:1,padding:`${sp(3)}px ${sp(4)}px`,border:`1px solid ${C.border}`,fontFamily:font.sans,fontSize:13,outline:"none",background:C.white}}/><select style={{padding:`${sp(3)}px ${sp(4)}px`,border:`1px solid ${C.border}`,fontFamily:font.sans,fontSize:12,background:C.white,color:C.text}}><option>Price: All</option><option>Under €1,000</option><option>€1,000–€2,000</option><option>Over €2,000</option></select><select style={{padding:`${sp(3)}px ${sp(4)}px`,border:`1px solid ${C.border}`,fontFamily:font.sans,fontSize:12,background:C.white,color:C.text}}><option>Bedrooms: All</option><option>Studio</option><option>1+</option><option>2+</option><option>3+</option></select><Btn primary>Apply Filters</Btn></div></Panel>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:sp(4)}}>
      {apts.map((a,i)=><Panel key={i} style={{padding:0,overflow:"hidden",cursor:"pointer"}}><div style={{position:"relative"}}><ImgPlaceholder w="100%" h={200} seed={i} style={{border:"none",borderBottom:`1px solid ${C.borderLight}`}}/>{a.featured&&<div style={{position:"absolute",top:sp(3),left:sp(3)}}><Badge variant="featured">Featured</Badge></div>}</div><div style={{padding:sp(5)}}><div style={{fontFamily:font.serif,fontSize:17,color:C.charcoal,marginBottom:sp(1)}}>{a.name}</div><div style={{fontFamily:font.sans,fontSize:11,color:C.text3,marginBottom:sp(3)}}>{a.addr}</div><div style={{display:"flex",gap:sp(4),fontFamily:font.sans,fontSize:11,color:C.text2,marginBottom:sp(4)}}><span>{a.beds===0?"Studio":`${a.beds} bed`}</span><span>{a.baths} bath</span><span>{a.sqm} m²</span></div><div style={{fontFamily:font.serif,fontSize:22,color:C.charcoal,marginBottom:sp(4)}}>€{a.price.toLocaleString()}<span style={{fontFamily:font.sans,fontSize:12,fontWeight:400,color:C.text3}}>/month</span></div><Divider style={{marginBottom:sp(4)}}/><div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><div style={{display:"flex",alignItems:"center",gap:sp(2)}}><Avatar name={a.owner} size={28}/><div><div style={{fontFamily:font.sans,fontSize:11,fontWeight:500,color:C.text}}>{a.owner}</div><div style={{fontFamily:font.sans,fontSize:10,color:C.text3}}>★ {a.rating} ({a.reviews})</div></div></div><Btn primary small>Apply Now</Btn></div></div></Panel>)}
    </div>
  </div>;
};

const ApplicationsPage = () => {
  const [activeTab, setActiveTab] = useState("All");
  const FILTER_TABS = ["All", "Pending", "Shortlisted", "Accepted", "Rejected", "Withdrawn"];
  const STATUS_CONFIG = {
    pending:    { label: "Awaiting landlord response", variant: "default" },
    shortlisted:{ label: "Landlord has shortlisted you", variant: "active" },
    accepted:   { label: "You've been accepted", variant: "verified" },
    rejected:   { label: "Not selected", variant: "default" },
    withdrawn:  { label: "You withdrew this application", variant: "default" },
  };

  const apps = [
    { name: "Modern Downtown Apartment", addr: "123 Main St, Luxembourg-Ville", applied: "March 8, 2024", status: "shortlisted", landlord: "Jean-Pierre Dupont", price: 1500 },
    { name: "Spacious Loft", addr: "321 Oak St, Esch-sur-Alzette", applied: "March 5, 2024", status: "accepted", landlord: "Anna Schmidt", price: 1800, leaseExpiry: "5 days" },
    { name: "Garden Apartment", addr: "12 Rue du Parc, Limpertsberg", applied: "February 28, 2024", status: "pending", landlord: "Marc Leclère", price: 1350 },
    { name: "City View Studio", addr: "88 Av. de la Gare, Gare", applied: "February 20, 2024", status: "rejected", landlord: "Sophie Brandt", price: 980 },
  ];

  const filtered = apps.filter(a => activeTab === "All" || a.status === activeTab.toLowerCase());
  const acceptedApp = apps.find(a => a.status === "accepted");

  return <div>
    <PageHeader title="My Applications" subtitle="Track your rental applications and communicate with landlords." />

    {/* Lease Offer Banner */}
    {acceptedApp && <div style={{ background: C.green, color: C.white, padding: `${sp(5)}px ${sp(6)}px`, marginBottom: sp(6), display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontFamily: font.sans, fontSize: 10, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", opacity: 0.8, marginBottom: sp(1) }}>Lease offer pending</div>
        <div style={{ fontFamily: font.serif, fontSize: 17, marginBottom: 3 }}>{acceptedApp.addr} · {acceptedApp.landlord}</div>
        <div style={{ fontFamily: font.sans, fontSize: 12, opacity: 0.75 }}>Offer expires in {acceptedApp.leaseExpiry}</div>
      </div>
      <Btn primary style={{ background: C.white, color: C.green, border: "none", fontWeight: 600 }}>Review and sign your lease →</Btn>
    </div>}

    {/* Filter Tabs */}
    <div style={{ borderBottom: `1px solid ${C.borderLight}`, marginBottom: sp(6) }}>
      <div style={{ display: "flex" }}>
        {FILTER_TABS.map(tab => {
          const count = tab === "All" ? apps.length : apps.filter(a => a.status === tab.toLowerCase()).length;
          return <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: `${sp(2.5)}px ${sp(4)}px`, border: "none", borderBottom: activeTab === tab ? `2px solid ${C.charcoal}` : "2px solid transparent", background: "transparent", fontFamily: font.sans, fontSize: 12, fontWeight: activeTab === tab ? 600 : 400, color: activeTab === tab ? C.charcoal : C.text3, cursor: "pointer", marginBottom: -1, whiteSpace: "nowrap" }}>
            {tab}{count > 0 ? <span style={{ background: activeTab === tab ? C.charcoal : C.surface, color: activeTab === tab ? C.white : C.text3, fontSize: 10, padding: "1px 5px", borderRadius: 2, marginLeft: 4 }}>{count}</span> : null}
          </button>;
        })}
      </div>
    </div>

    {/* Cards / Empty State */}
    {filtered.length === 0
      ? <Panel style={{ textAlign: "center", padding: sp(12) }}>
          <div style={{ fontFamily: font.serif, fontSize: 18, color: C.text2, marginBottom: sp(3) }}>
            {activeTab === "All" ? "You haven't applied to any listings yet" : `No ${activeTab.toLowerCase()} applications`}
          </div>
          <div style={{ fontFamily: font.sans, fontSize: 12, color: C.text3, marginBottom: sp(5) }}>
            {activeTab === "All" ? "Find your next home and submit your Rental Passport to landlords." : "Check another tab or keep browsing."}
          </div>
          {activeTab === "All" && <Btn primary>Browse listings</Btn>}
        </Panel>
      : <div style={{ display: "flex", flexDirection: "column", gap: sp(4) }}>
          {filtered.map((a, i) => {
            const sc = STATUS_CONFIG[a.status];
            const isActive = a.status === "pending" || a.status === "shortlisted";
            const isAccepted = a.status === "accepted";
            return <Panel key={i} style={{ opacity: a.status === "rejected" || a.status === "withdrawn" ? 0.6 : 1 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: sp(4), marginBottom: sp(5) }}>
                <ImgPlaceholder w={64} h={48} seed={i + 3} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: font.serif, fontSize: 16, color: C.charcoal }}>{a.name}</div>
                  <div style={{ fontFamily: font.sans, fontSize: 11, color: C.text3 }}>{a.addr}</div>
                  <Timestamp>Applied on {a.applied}</Timestamp>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: sp(2) }}>
                  <Badge variant={sc.variant}>{sc.label}</Badge>
                  <div style={{ fontFamily: font.serif, fontSize: 15, color: C.charcoal }}>€{a.price.toLocaleString()}/month</div>
                </div>
              </div>
              <Divider style={{ marginBottom: sp(4) }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: sp(3) }}>
                  <Avatar name={a.landlord} size={32} />
                  <div>
                    <div style={{ fontFamily: font.sans, fontSize: 13, fontWeight: 500, color: C.text }}>{a.landlord}</div>
                    <div style={{ fontFamily: font.sans, fontSize: 10, color: C.text3, textTransform: "uppercase", letterSpacing: 0.5 }}>Property Owner</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: sp(2), alignItems: "center" }}>
                  <Btn small>View listing</Btn>
                  {isActive && <>
                    <Btn small>Message landlord</Btn>
                    <Btn danger small>Withdraw</Btn>
                  </>}
                  {isAccepted && <Btn primary small>View lease offer →</Btn>}
                </div>
              </div>
            </Panel>;
          })}
        </div>
    }
  </div>;
};

export default function App() {
  const [role,setRole]=useState("tenant");
  const [page,setPage]=useState("profile");
  const tenantNav=[{id:"profile",label:"My Profile"},{id:"browse",label:"Browse"},{id:"applications",label:"Applications",badge:2}];
  const landlordNav=[{id:"dashboard",label:"Portfolio"},{id:"requests",label:"Requests",badge:3}];
  const navItems=role==="tenant"?tenantNav:landlordNav;
  const user={name:role==="tenant"?"Emma Schmidt":"Jean-Pierre Dupont",role,canSwitch:true,onSwitch:()=>{const nr=role==="tenant"?"landlord":"tenant";setRole(nr);setPage(nr==="tenant"?"profile":"dashboard")}};
  const renderPage=()=>{switch(page){case"dashboard":return (<DashboardPage/>);case"requests":return (<RequestsPage/>);case"profile":return (<ProfilePage/>);case"browse":return (<BrowsePage/>);case"applications":return (<ApplicationsPage/>);default:return (<ProfilePage/>)}};
  return <div style={{display:"flex",minHeight:"100vh",background:C.bg,fontFamily:font.sans}}>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;1,400&family=Public+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
    <Sidebar items={navItems} active={page} onNav={setPage} user={user}/>
    <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0}}>
      <div style={{height:2,display:"flex"}}><div style={{flex:1,background:C.red}}/><div style={{flex:1,background:C.white}}/><div style={{flex:1,background:C.navy}}/></div>
      <div style={{flex:1,padding:sp(8),overflowY:"auto"}}>{renderPage()}</div>
      <div style={{borderTop:`1px solid ${C.borderLight}`,padding:`${sp(3)}px ${sp(8)}px`,display:"flex",justifyContent:"space-between",fontFamily:font.sans,fontSize:10,color:C.muted,letterSpacing:0.5}}><span>TopHaus.lu — National Rental Infrastructure · Grand-Duché de Luxembourg</span><span>Privacy Policy · Terms of Service · Accessibility · Contact</span></div>
    </div>
  </div>;
}
