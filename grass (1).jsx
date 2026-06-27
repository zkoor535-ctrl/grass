import React, { useState, useEffect, useRef } from "react";
import {
  Sprout, Leaf, Droplets, Thermometer, FlaskConical, MapPin,
  MessageCircle, Send, X, Sparkles, Activity, Sun, Info,
  Map as MapIcon, Home as HomeIcon, Loader2, Navigation, Cpu, Wind
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, YAxis } from "recharts";

/* ============================ STYLES ============================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');

.grass-root{
  --soil:#0E1C13; --soil2:#11231A; --panel:#15291D; --panel2:#1B3727;
  --line:rgba(155,224,91,.14); --line2:rgba(155,224,91,.28);
  --leaf:#3FA34D; --sprout:#9BE05B; --sprout-dim:#6FB23E;
  --sand:#EFE7D2; --mist:#A9C7AE; --mute:#7C9A83;
  --aqua:#46C2D6; --ember:#F0995A; --lilac:#B49BE0; --danger:#E86F6F;
  font-family:'IBM Plex Sans Arabic',sans-serif;
  color:var(--sand); background:var(--soil);
  min-height:100vh; position:relative; overflow-x:hidden;
  -webkit-font-smoothing:antialiased;
}
.grass-root *{box-sizing:border-box;}
.gr-display{font-family:'Reem Kufi',sans-serif;}
.grass-root::before{
  content:""; position:fixed; inset:0; pointer-events:none; z-index:0;
  background:
    radial-gradient(900px 500px at 80% -10%, rgba(70,194,214,.08), transparent 60%),
    radial-gradient(700px 600px at 10% 110%, rgba(155,224,91,.08), transparent 60%),
    linear-gradient(180deg,#0E1C13,#0B1710);
}
.gr-wrap{position:relative; z-index:1;}

/* NAV */
.gr-nav{
  position:sticky; top:0; z-index:50;
  display:flex; align-items:center; gap:18px;
  padding:14px 26px;
  background:rgba(11,23,16,.72); backdrop-filter:blur(14px);
  border-bottom:1px solid var(--line);
}
.gr-logo{display:flex; align-items:center; gap:11px; margin-left:auto;}
.gr-logo .mark{
  width:38px; height:38px; border-radius:12px;
  display:grid; place-items:center;
  background:linear-gradient(150deg,#16291D,#0B1710);
  border:1px solid rgba(155,224,91,.32);
  box-shadow:0 0 22px rgba(155,224,91,.16);
}
.gr-logo h1{font-size:22px; font-weight:700; letter-spacing:.5px; margin:0;}
.gr-logo small{display:block; font-size:10.5px; color:var(--mute); letter-spacing:2px; font-weight:400;}
.gr-links{display:flex; gap:6px; flex-wrap:wrap;}
.gr-link{
  display:flex; align-items:center; gap:7px;
  padding:9px 15px; border-radius:11px; cursor:pointer;
  font-size:14.5px; color:var(--mist); font-weight:500;
  border:1px solid transparent; transition:.22s; background:transparent;
}
.gr-link:hover{color:var(--sand); background:rgba(155,224,91,.06);}
.gr-link.on{color:var(--soil); background:var(--sprout); border-color:var(--sprout);
  box-shadow:0 4px 18px rgba(155,224,91,.25); font-weight:600;}
.gr-demo{
  font-size:11px; color:var(--ember); border:1px solid rgba(240,153,90,.35);
  padding:4px 10px; border-radius:20px; display:flex; gap:6px; align-items:center;
}
.gr-demo i{width:6px; height:6px; border-radius:50%; background:var(--ember); animation:blink 1.6s infinite;}
@keyframes blink{50%{opacity:.25;}}

.gr-page{max-width:1180px; margin:0 auto; padding:42px 26px 90px;}
.eyebrow{
  display:inline-flex; align-items:center; gap:8px; font-size:12.5px;
  letter-spacing:3px; color:var(--sprout); font-weight:500;
  text-transform:uppercase; margin-bottom:18px;
}
.eyebrow .ln{width:34px; height:1px; background:var(--line2);}

/* HERO */
.hero{position:relative; padding:36px 0 14px; text-align:center;}
.hero h2{font-size:clamp(40px,7vw,78px); line-height:1.02; margin:0 0 18px; font-weight:700;}
.hero h2 .grow{
  background:linear-gradient(120deg,var(--sprout),var(--aqua));
  -webkit-background-clip:text; background-clip:text; color:transparent;
}
.hero p{max-width:580px; margin:0 auto 30px; font-size:17px; color:var(--mist); line-height:1.9;}
.hero-cta{display:flex; gap:14px; justify-content:center; flex-wrap:wrap;}
.btn{
  font-family:'IBM Plex Sans Arabic'; font-size:15px; font-weight:600; cursor:pointer;
  padding:13px 26px; border-radius:13px; border:1px solid transparent; transition:.2s;
  display:inline-flex; align-items:center; gap:9px;
}
.btn-pri{background:var(--sprout); color:var(--soil); box-shadow:0 6px 24px rgba(155,224,91,.22);}
.btn-pri:hover{transform:translateY(-2px); box-shadow:0 10px 32px rgba(155,224,91,.34);}
.btn-gho{background:rgba(155,224,91,.05); color:var(--sand); border-color:var(--line2);}
.btn-gho:hover{background:rgba(155,224,91,.12);}

.hero-stage{position:relative; height:260px; margin-top:30px;}
.seed{
  position:absolute; left:50%; bottom:0; transform:translateX(-50%);
  width:5px; background:linear-gradient(var(--sprout),var(--leaf));
  border-radius:4px; transform-origin:bottom; animation:sprout 2.4s ease forwards;
}
@keyframes sprout{from{height:0;}to{height:150px;}}
.particle{position:absolute; border-radius:50%; background:var(--sprout); opacity:.5; animation:rise linear infinite;}
@keyframes rise{from{transform:translateY(40px); opacity:0;}10%{opacity:.55;}to{transform:translateY(-260px); opacity:0;}}

/* QUICK STATUS STRIP */
.strip{display:flex; gap:14px; flex-wrap:wrap; justify-content:center; margin-top:18px;}
.chip{
  display:flex; align-items:center; gap:10px; padding:12px 18px; border-radius:14px;
  background:rgba(20,40,28,.6); border:1px solid var(--line); min-width:150px;
}
.chip .dot{width:9px; height:9px; border-radius:50%; box-shadow:0 0 10px currentColor;}
.chip .v{font-size:20px; font-weight:600; font-family:'IBM Plex Sans Arabic';}
.chip .l{font-size:11.5px; color:var(--mute);}

/* FEATURE CARDS */
.grid3{display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-top:54px;}
.card{
  background:linear-gradient(165deg,var(--panel),var(--soil2));
  border:1px solid var(--line); border-radius:20px; padding:24px;
  transition:.25s; position:relative; overflow:hidden;
}
.card:hover{border-color:var(--line2); transform:translateY(-3px);}
.card .ic{width:46px; height:46px; border-radius:13px; display:grid; place-items:center; margin-bottom:16px;}
.card h3{font-size:18px; margin:0 0 8px; font-weight:600;}
.card p{font-size:14px; color:var(--mist); line-height:1.8; margin:0;}

/* HOME INTERACTIVE STAGE */
.home-stage{display:grid; grid-template-columns:1.05fr .95fr; gap:20px; margin-top:40px; align-items:stretch;}
.soil-card{
  background:linear-gradient(165deg,var(--panel),var(--soil2)); border:1px solid var(--line);
  border-radius:22px; padding:18px; position:relative; overflow:hidden;
}
.soil-card .hint{position:absolute; top:16px; right:18px; font-size:12px; color:var(--mute); display:flex; gap:7px; align-items:center; z-index:3;}
.hot{cursor:pointer;}
.tip-badge{
  position:absolute; z-index:4; pointer-events:none; transform:translate(-50%,-115%);
  background:rgba(9,18,12,.95); border:1px solid var(--line2); border-radius:11px;
  padding:8px 12px; font-size:13px; white-space:nowrap; box-shadow:0 8px 24px rgba(0,0,0,.45);
}
.tip-badge b{font-family:'IBM Plex Sans Arabic'; font-weight:600;}
.plant-sway{transform-origin:bottom center; animation:sway 4.5s ease-in-out infinite;}
@keyframes sway{0%,100%{transform:rotate(-2.5deg);}50%{transform:rotate(2.5deg);}}

.hero-side{display:flex; flex-direction:column; gap:16px;}
.score-card{
  background:linear-gradient(165deg,var(--panel),var(--soil2)); border:1px solid var(--line);
  border-radius:22px; padding:22px; display:flex; align-items:center; gap:20px;
}
.score-meta h4{margin:0 0 4px; font-size:15px; color:var(--mist); font-weight:500;}
.score-verdict{font-size:22px; font-weight:700; font-family:'Reem Kufi';}
.score-sub{font-size:13px; color:var(--mute); margin-top:6px; line-height:1.7;}
.mini-bars{display:flex; flex-direction:column; gap:11px; flex:1;}
.mbar{display:flex; align-items:center; gap:10px; font-size:12.5px; color:var(--mist);}
.mbar .track{flex:1; height:7px; border-radius:6px; background:rgba(155,224,91,.08); overflow:hidden;}
.mbar .fill{height:100%; border-radius:6px; transition:width .9s cubic-bezier(.4,0,.2,1);}

/* CROP EXPLORER */
.crop-card{
  background:linear-gradient(165deg,var(--panel),var(--soil2)); border:1px solid var(--line);
  border-radius:22px; padding:24px; margin-top:20px;
}
.season-tabs{display:flex; gap:10px; flex-wrap:wrap; margin:16px 0 20px;}
.stab{
  display:flex; align-items:center; gap:8px; padding:11px 18px; border-radius:13px; cursor:pointer;
  background:rgba(155,224,91,.05); border:1px solid var(--line); color:var(--mist);
  font-family:'IBM Plex Sans Arabic'; font-size:14.5px; font-weight:500; transition:.2s;
}
.stab:hover{background:rgba(155,224,91,.1); color:var(--sand);}
.stab.on{background:var(--sprout); color:var(--soil); border-color:var(--sprout); font-weight:600; box-shadow:0 5px 18px rgba(155,224,91,.22);}
.crop-body{display:flex; flex-wrap:wrap; gap:24px; align-items:center;}
.crop-chips{display:flex; flex-wrap:wrap; gap:10px; flex:1; min-width:240px;}
.crop-chip{
  font-size:14px; padding:9px 15px; border-radius:30px; background:rgba(70,194,214,.08);
  border:1px solid rgba(70,194,214,.22); color:#bfe9f2; animation:fadeUp .4s ease backwards;
}
.crop-tip{flex:1; min-width:220px; font-size:14px; color:var(--mist); line-height:1.85; padding:14px 16px;
  background:rgba(155,224,91,.05); border-right:3px solid var(--sprout); border-radius:10px;}
@keyframes fadeUp{from{opacity:0; transform:translateY(8px);}}

.card.clickable{cursor:pointer;}
.card .go-arrow{position:absolute; bottom:18px; left:20px; color:var(--sprout); opacity:0; transform:translateX(6px); transition:.25s;}
.card.clickable:hover .go-arrow{opacity:1; transform:translateX(0);}

@media(max-width:860px){ .home-stage{grid-template-columns:1fr;} }

/* SECTION TITLES */
.sec-head{margin-bottom:30px;}
.sec-head h2{font-size:clamp(30px,4.5vw,46px); margin:0 0 12px; font-weight:700;}
.sec-head p{font-size:16px; color:var(--mist); max-width:560px; line-height:1.85; margin:0;}

/* SENSOR CARDS */
.sensors{display:grid; grid-template-columns:repeat(3,1fr); gap:20px;}
.scard{
  background:linear-gradient(165deg,var(--panel),var(--soil2));
  border:1px solid var(--line); border-radius:22px; padding:26px; position:relative; overflow:hidden;
}
.scard .top{display:flex; align-items:center; gap:12px; margin-bottom:6px;}
.scard .top .ic{width:42px; height:42px; border-radius:12px; display:grid; place-items:center;}
.scard .top .name{font-size:16px; font-weight:600;}
.scard .top .unit{font-size:12px; color:var(--mute);}
.gauge-wrap{display:flex; justify-content:center; margin:8px 0;}
.gauge-val{font-size:38px; font-weight:600; line-height:1; font-family:'IBM Plex Sans Arabic';}
.gauge-u{font-size:14px; color:var(--mute);}
.status-pill{
  display:inline-flex; align-items:center; gap:7px; font-size:13px; font-weight:600;
  padding:6px 13px; border-radius:20px; margin:0 auto;
}
.spark{height:54px; margin-top:14px; opacity:.9;}

/* MAP */
.map-frame{
  position:relative; border:1px solid var(--line2); border-radius:24px; overflow:hidden;
  background:#0A1510; box-shadow:0 24px 60px rgba(0,0,0,.4);
}
.map-overlay{
  position:absolute; top:18px; right:18px; z-index:5;
  background:rgba(11,23,16,.82); backdrop-filter:blur(10px);
  border:1px solid var(--line2); border-radius:16px; padding:16px 18px; min-width:210px;
}
.map-overlay .ttl{font-size:13px; color:var(--mute); display:flex; gap:7px; align-items:center; margin-bottom:12px;}
.mrow{display:flex; align-items:center; justify-content:space-between; gap:14px; padding:6px 0;}
.mrow .lab{display:flex; align-items:center; gap:8px; font-size:13.5px; color:var(--mist);}
.mrow .num{font-size:15px; font-weight:600; font-family:'IBM Plex Sans Arabic';}
.coords{
  position:absolute; bottom:16px; left:16px; z-index:5; font-size:12px; color:var(--mist);
  background:rgba(11,23,16,.72); padding:8px 13px; border-radius:10px; border:1px solid var(--line);
  display:flex; align-items:center; gap:8px; font-family:'IBM Plex Sans Arabic';
}
.ripple{transform-origin:center; animation:rip 4s ease-out infinite;}
.ripple.r2{animation-delay:1.3s;} .ripple.r3{animation-delay:2.6s;}
@keyframes rip{0%{transform:scale(.3); opacity:.7;}100%{transform:scale(1); opacity:0;}}
.wave{animation:wave 5s ease-in-out infinite;}
@keyframes wave{50%{opacity:.45; transform:translateX(8px);}}

/* ABOUT */
.about-grid{display:grid; grid-template-columns:1.2fr .8fr; gap:24px; align-items:start;}
.steps{display:flex; flex-direction:column; gap:2px;}
.step{display:flex; gap:16px; padding:18px 0; border-bottom:1px solid var(--line);}
.step .n{
  width:38px; height:38px; flex:0 0 38px; border-radius:11px; display:grid; place-items:center;
  font-family:'Reem Kufi'; font-weight:600; font-size:16px; color:var(--sprout);
  background:rgba(155,224,91,.08); border:1px solid var(--line2);
}
.step h4{margin:0 0 5px; font-size:16px; font-weight:600;}
.step p{margin:0; font-size:14px; color:var(--mist); line-height:1.8;}
.spec{background:linear-gradient(165deg,var(--panel),var(--soil2)); border:1px solid var(--line);
  border-radius:20px; padding:24px;}
.spec h4{margin:0 0 18px; font-size:16px; display:flex; gap:9px; align-items:center;}
.spec .srow{display:flex; justify-content:space-between; padding:11px 0; border-bottom:1px solid var(--line); font-size:14px;}
.spec .srow:last-child{border:none;} .spec .srow .k{color:var(--mist);} .spec .srow .v{font-weight:600;}

/* CHAT */
.chat-fab{
  position:fixed; bottom:24px; left:24px; z-index:60;
  width:60px; height:60px; border-radius:18px; border:none; cursor:pointer;
  background:linear-gradient(140deg,var(--sprout),var(--leaf)); color:var(--soil);
  display:grid; place-items:center; box-shadow:0 10px 30px rgba(155,224,91,.35);
  transition:.25s;
}
.chat-fab:hover{transform:scale(1.06) rotate(-4deg);}
.chat-panel{
  position:fixed; bottom:96px; left:24px; z-index:60; width:380px; max-width:calc(100vw - 36px);
  height:540px; max-height:calc(100vh - 130px); display:flex; flex-direction:column;
  background:linear-gradient(180deg,#13251A,#0C1812); border:1px solid var(--line2);
  border-radius:22px; overflow:hidden; box-shadow:0 24px 70px rgba(0,0,0,.55);
  animation:pop .25s ease;
}
@keyframes pop{from{transform:translateY(14px); opacity:0;}}
.chat-head{display:flex; align-items:center; gap:12px; padding:16px 18px; border-bottom:1px solid var(--line);}
.chat-head .av{width:40px; height:40px; border-radius:12px; display:grid; place-items:center;
  background:linear-gradient(150deg,#16291D,#0B1710); border:1px solid rgba(155,224,91,.32);}
.chat-head .nm{font-weight:600; font-size:16px;}
.chat-head .st{font-size:11.5px; color:var(--sprout); display:flex; gap:6px; align-items:center;}
.chat-head .st i{width:7px;height:7px;border-radius:50%;background:var(--sprout);box-shadow:0 0 8px var(--sprout);}
.chat-x{margin-right:auto; background:none; border:none; color:var(--mute); cursor:pointer; padding:6px;}
.chat-body{flex:1; overflow-y:auto; padding:18px; display:flex; flex-direction:column; gap:12px;}
.msg{max-width:84%; padding:11px 15px; border-radius:15px; font-size:14px; line-height:1.75; white-space:pre-wrap;}
.msg.u{align-self:flex-start; background:var(--sprout); color:var(--soil); border-bottom-right-radius:5px;}
.msg.a{align-self:flex-end; background:rgba(155,224,91,.07); border:1px solid var(--line); border-bottom-left-radius:5px;}
.chips{display:flex; gap:8px; flex-wrap:wrap; padding:0 18px 12px;}
.qchip{font-size:12.5px; color:var(--mist); background:rgba(155,224,91,.06); border:1px solid var(--line);
  padding:8px 12px; border-radius:20px; cursor:pointer; transition:.2s;}
.qchip:hover{background:rgba(155,224,91,.13); color:var(--sand);}
.chat-input{display:flex; gap:9px; padding:14px; border-top:1px solid var(--line);}
.chat-input input{flex:1; background:rgba(11,23,16,.7); border:1px solid var(--line2); border-radius:12px;
  padding:11px 14px; color:var(--sand); font-family:'IBM Plex Sans Arabic'; font-size:14px; outline:none;}
.chat-input input:focus{border-color:var(--sprout);}
.chat-input button{width:44px; border:none; border-radius:12px; background:var(--sprout); color:var(--soil);
  cursor:pointer; display:grid; place-items:center; flex:0 0 44px;}
.chat-input button:disabled{opacity:.4; cursor:default;}
.typing{display:flex; gap:5px; align-self:flex-end; padding:12px 16px;}
.typing i{width:7px; height:7px; border-radius:50%; background:var(--mist); animation:tp 1.2s infinite;}
.typing i:nth-child(2){animation-delay:.2s;} .typing i:nth-child(3){animation-delay:.4s;}
@keyframes tp{0%,60%,100%{opacity:.3; transform:translateY(0);}30%{opacity:1; transform:translateY(-4px);}}

.spin{animation:spin 1s linear infinite;} @keyframes spin{to{transform:rotate(360deg);}}
.bot-anim .bot-eye{animation:botblink 3.4s infinite;transform-origin:center;}
@keyframes botblink{0%,92%,100%{transform:scaleY(1);}96%{transform:scaleY(.15);}}
.foot{text-align:center; padding:26px; font-size:13px; color:var(--mute); border-top:1px solid var(--line);}

@media(max-width:860px){
  .grid3,.sensors{grid-template-columns:1fr;}
  .about-grid{grid-template-columns:1fr;}
  .gr-logo small{display:none;}
}
@media(prefers-reduced-motion:reduce){
  *{animation-duration:.001s !important; animation-iteration-count:1 !important;}
}
`;

/* ============================ DATA HELPERS ============================ */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const COLORS = { moisture: "#46C2D6", salinity: "#B49BE0", temp: "#F0995A" };

function nextVal(metric, prev) {
  if (metric === "moisture") return clamp(prev + (Math.random() - 0.5) * 3.4, 22, 64);
  if (metric === "salinity") return clamp(prev + (Math.random() - 0.5) * 0.18, 1.1, 3.1);
  return clamp(prev + (Math.random() - 0.5) * 0.9, 27, 38); // temp
}
function seedHistory(metric, start, n = 22) {
  const arr = []; let v = start;
  for (let i = 0; i < n; i++) { v = nextVal(metric, v); arr.push({ i, v: +v.toFixed(2) }); }
  return arr;
}

function status(metric, v) {
  if (metric === "moisture") {
    if (v < 28) return { t: "تربة جافة", c: "#F0995A" };
    if (v > 58) return { t: "رطوبة مرتفعة", c: "#46C2D6" };
    return { t: "رطوبة مثالية", c: "#9BE05B" };
  }
  if (metric === "salinity") {
    if (v < 2) return { t: "ملوحة منخفضة", c: "#9BE05B" };
    if (v < 2.6) return { t: "ملوحة متوسطة", c: "#F0995A" };
    return { t: "ملوحة مرتفعة", c: "#E86F6F" };
  }
  if (v < 30) return { t: "حرارة معتدلة", c: "#9BE05B" };
  if (v < 35) return { t: "حرارة مرتفعة", c: "#F0995A" };
  return { t: "حرارة عالية", c: "#E86F6F" };
}

function soilHealth(r) {
  const m = 100 - Math.min(100, Math.abs(44 - r.moisture) * 2.4);
  const s = clamp(100 - Math.max(0, (r.salinity - 1.8) * 42) - Math.max(0, (1.4 - r.salinity) * 22), 30, 100);
  const t = clamp(100 - Math.max(0, (r.temp - 30) * 6), 35, 100);
  const total = Math.round((m + s + t) / 3);
  let verdict = { t: "تحتاج عناية", c: "#E86F6F" };
  if (total >= 80) verdict = { t: "ممتازة", c: "#9BE05B" };
  else if (total >= 62) verdict = { t: "جيدة", c: "#9BE05B" };
  else if (total >= 45) verdict = { t: "متوسطة", c: "#F0995A" };
  return { total, verdict, parts: { moisture: Math.round(m), salinity: Math.round(s), temp: Math.round(t) } };
}

const SEASONS = [
  { id: "winter", name: "الشتاء", months: "نوفمبر – فبراير", crops: ["طماطم", "خيار", "جزر", "بصل", "خس", "ملفوف", "فلفل", "باذنجان"], tip: "أفضل موسم زراعي في صحار — الجو معتدل ومثالي لمعظم الخضروات الورقية والثمرية." },
  { id: "spring", name: "الربيع", months: "مارس – أبريل", crops: ["ذرة", "بطيخ", "شمام", "فاصوليا", "بامية مبكرة"], tip: "ابدأ المحاصيل الصيفية مبكراً قبل اشتداد الحرارة، وراقب الرطوبة عن قرب." },
  { id: "summer", name: "الصيف", months: "مايو – أغسطس", crops: ["بامية", "لوبيا", "ذرة رفيعة", "باذنجان", "رطب النخيل"], tip: "اختر محاصيل مقاومة للحرارة، وزِد الري في ساعات الصباح الباكر والمساء." },
  { id: "autumn", name: "الخريف", months: "سبتمبر – أكتوبر", crops: ["فجل", "جرجير", "سبانخ", "بصل", "تجهيز التربة"], tip: "هيّئ التربة وأضف السماد العضوي والفحم الحيوي استعداداً لموسم الشتاء." },
];

/* ============================ INTERACTIVE SOIL SCENE ============================ */
function SoilScene({ readings }) {
  const [hov, setHov] = useState(null);
  const tempGlow = clamp((readings.temp - 26) / 14, 0, 1);
  const waterH = 150 * clamp(readings.moisture / 100, 0, 1);
  const waterY = 290 - waterH;
  const saltOp = clamp((readings.salinity - 1) / 2.2, 0.08, 1);
  const info = {
    temp: { x: 78, y: 62, c: COLORS.temp, label: "حرارة التربة", val: `${Math.round(readings.temp)}°م` },
    moisture: { x: 180, y: waterY, c: COLORS.moisture, label: "رطوبة التربة", val: `${Math.round(readings.moisture)}%` },
    salinity: { x: 270, y: 235, c: COLORS.salinity, label: "ملوحة التربة", val: `${readings.salinity.toFixed(2)} dS/m` },
  };
  const cur = hov ? info[hov] : null;
  return (
    <div className="soil-card">
      <div className="hint"><Info size={13} color="#9BE05B" /> مرّر على العناصر</div>
      <svg viewBox="0 0 360 300" width="100%" style={{ display: "block" }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#163022" /><stop offset="100%" stopColor="#0E2218" /></linearGradient>
          <linearGradient id="soilg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a2a18" /><stop offset="100%" stopColor="#241a0f" /></linearGradient>
          <clipPath id="soilclip"><rect x="0" y="140" width="360" height="160" rx="0" /></clipPath>
        </defs>
        <rect width="360" height="300" fill="url(#sky)" />
        {/* SUN — temperature */}
        <g className="hot" onMouseEnter={() => setHov("temp")} onMouseLeave={() => setHov(null)}>
          <circle cx="78" cy="62" r={26 + tempGlow * 16} fill={COLORS.temp} opacity={0.06 + tempGlow * 0.22} />
          <circle cx="78" cy="62" r={18 + tempGlow * 4} fill={COLORS.temp} opacity={0.85}
            style={{ filter: `drop-shadow(0 0 ${6 + tempGlow * 14}px ${COLORS.temp})`, transition: "all .9s ease" }} />
          {hov === "temp" && <circle cx="78" cy="62" r="34" fill="none" stroke={COLORS.temp} strokeWidth="1.5" />}
        </g>
        {/* soil */}
        <rect x="0" y="140" width="360" height="160" fill="url(#soilg)" />
        <line x1="0" y1="140" x2="360" y2="140" stroke="#4a3a24" strokeWidth="2" />
        {/* WATER fill — moisture */}
        <g className="hot" onMouseEnter={() => setHov("moisture")} onMouseLeave={() => setHov(null)} clipPath="url(#soilclip)">
          <rect x="0" y={waterY} width="360" height={waterH + 10} fill={COLORS.moisture} opacity="0.16" style={{ transition: "all .9s ease" }} />
          <line x1="0" y1={waterY} x2="360" y2={waterY} stroke={COLORS.moisture} strokeWidth="2" opacity="0.55" style={{ transition: "all .9s ease" }} />
          {[40, 120, 230, 320].map((x, i) => (
            <circle key={i} cx={x} cy={waterY + 14 + (i % 2) * 18} r="3" fill={COLORS.moisture} opacity="0.5" />
          ))}
        </g>
        {/* SALT crystals — salinity */}
        <g className="hot" onMouseEnter={() => setHov("salinity")} onMouseLeave={() => setHov(null)}>
          <rect x="210" y="170" width="120" height="120" fill="transparent" />
          {[[240, 200], [270, 230], [300, 195], [255, 255], [295, 250], [225, 235]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="6" height="6" fill={COLORS.salinity} opacity={saltOp}
              transform={`rotate(45 ${x + 3} ${y + 3})`} style={{ transition: "opacity .9s ease" }} />
          ))}
          {hov === "salinity" && <rect x="212" y="172" width="116" height="116" rx="8" fill="none" stroke={COLORS.salinity} strokeWidth="1.4" />}
        </g>
        {/* plant */}
        <g className="plant-sway">
          <path d="M180,140 L180,95" stroke="#6FB23E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M180,118 q-22,-6 -30,-22 q22,2 30,22" fill="#4FA34D" />
          <path d="M180,108 q22,-8 32,-24 q-22,1 -32,24" fill="#5DBE58" />
          <path d="M180,95 q-3,-12 4,-20 q5,9 -4,20" fill="#9BE05B" />
        </g>
        {/* sensor probe */}
        <rect x="148" y="150" width="5" height="95" rx="2.5" fill="#cdd3c8" opacity="0.55" />
        <rect x="143" y="138" width="15" height="14" rx="4" fill="#162B1D" stroke="#9BE05B" strokeWidth="1.4" />
        <circle cx="147" cy="145" r="1.6" fill="#9BE05B" /><circle cx="154" cy="145" r="1.6" fill="#9BE05B" />
      </svg>
      {cur && (
        <div className="tip-badge" style={{ left: `${(cur.x / 360) * 100}%`, top: `${((cur.y) / 300) * 100}%`, color: cur.c }}>
          {cur.label} · <b>{cur.val}</b>
        </div>
      )}
    </div>
  );
}

/* ============================ GAUGE ============================ */
function Gauge({ frac, color, children }) {
  const r = 54, c = 2 * Math.PI * r, off = c * (1 - clamp(frac, 0, 1));
  return (
    <div className="gauge-wrap">
      <svg width="138" height="138" viewBox="0 0 138 138">
        <circle cx="69" cy="69" r={r} fill="none" stroke="rgba(155,224,91,.08)" strokeWidth="10" />
        <circle cx="69" cy="69" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={off} transform="rotate(-90 69 69)"
          style={{ transition: "stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)", filter: `drop-shadow(0 0 6px ${color}66)` }} />
        <foreignObject x="0" y="0" width="138" height="138">
          <div style={{ height: "100%", display: "grid", placeItems: "center", textAlign: "center" }}>
            <div>{children}</div>
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

function SensorCard({ metric, value, hist, icon, name, unit, fracMax }) {
  const s = status(metric, value);
  const Icon = icon;
  return (
    <div className="scard">
      <div className="top">
        <div className="ic" style={{ background: `${COLORS[metric]}1A`, color: COLORS[metric] }}><Icon size={21} /></div>
        <div><div className="name">{name}</div><div className="unit">{unit}</div></div>
      </div>
      <Gauge frac={value / fracMax} color={COLORS[metric]}>
        <div className="gauge-val">{metric === "salinity" ? value.toFixed(2) : Math.round(value)}</div>
        <div className="gauge-u">{metric === "moisture" ? "%" : metric === "temp" ? "°م" : "dS/m"}</div>
      </Gauge>
      <div style={{ textAlign: "center", marginTop: 6 }}>
        <span className="status-pill" style={{ color: s.c, background: `${s.c}18` }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.c, boxShadow: `0 0 8px ${s.c}` }} />{s.t}
        </span>
      </div>
      <div className="spark">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={hist}>
            <defs>
              <linearGradient id={`g-${metric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS[metric]} stopOpacity={0.5} />
                <stop offset="100%" stopColor={COLORS[metric]} stopOpacity={0} />
              </linearGradient>
            </defs>
            <YAxis domain={["dataMin", "dataMax"]} hide />
            <Area type="monotone" dataKey="v" stroke={COLORS[metric]} strokeWidth={2}
              fill={`url(#g-${metric})`} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================ MAP ============================ */
function FarmMap({ readings }) {
  return (
    <div className="map-frame">
      <svg viewBox="0 0 900 520" width="100%" style={{ display: "block" }}>
        <defs>
          <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#13261A" /><stop offset="100%" stopColor="#0C1812" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#10333B" /><stop offset="100%" stopColor="#0B2128" />
          </linearGradient>
          <linearGradient id="plotA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F3D27" /><stop offset="100%" stopColor="#16301D" />
          </linearGradient>
          <radialGradient id="glow"><stop offset="0%" stopColor="#9BE05B" stopOpacity=".4" /><stop offset="100%" stopColor="#9BE05B" stopOpacity="0" /></radialGradient>
        </defs>

        <rect width="900" height="520" fill="url(#land)" />
        {/* sea — top edge (Gulf of Oman, NE of Sohar) */}
        <path d="M0,0 L900,0 L900,150 Q650,110 420,150 Q230,182 0,140 Z" fill="url(#sea)" />
        {[0, 1, 2].map(i => (
          <path key={i} className="wave" d={`M${20 + i * 30},${60 + i * 22} q120,-18 240,0 t240,0 t240,0`}
            fill="none" stroke="#46C2D6" strokeWidth="1.4" opacity=".25" style={{ animationDelay: `${i * 0.8}s` }} />
        ))}
        <text x="120" y="48" fill="#46C2D6" opacity=".55" fontSize="14" fontFamily="Reem Kufi">خليج عُمان</text>

        {/* roads */}
        <path d="M0,300 Q450,260 900,310" fill="none" stroke="#0A140E" strokeWidth="22" />
        <path d="M0,300 Q450,260 900,310" fill="none" stroke="#1a2c1f" strokeWidth="2" strokeDasharray="14 12" />
        <path d="M470,160 L500,520" fill="none" stroke="#0A140E" strokeWidth="16" />

        {/* field plots */}
        {[
          { x: 80, y: 200, w: 150, h: 90 }, { x: 250, y: 330, w: 140, h: 110 },
          { x: 600, y: 180, w: 160, h: 95 }, { x: 640, y: 340, w: 170, h: 120 },
        ].map((p, i) => (
          <g key={i}>
            <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="10" fill="url(#plotA)" stroke="#23472d" strokeWidth="1" />
            {Array.from({ length: Math.floor(p.h / 14) }).map((_, r) => (
              <line key={r} x1={p.x + 8} y1={p.y + 10 + r * 14} x2={p.x + p.w - 8} y2={p.y + 10 + r * 14}
                stroke="#2c5836" strokeWidth="1.4" opacity=".55" />
            ))}
          </g>
        ))}

        {/* palms */}
        {[[150, 470], [820, 120], [400, 230], [560, 470], [60, 360]].map(([x, y], i) => (
          <g key={i} opacity=".7">
            <line x1={x} y1={y} x2={x} y2={y - 16} stroke="#3a5a2c" strokeWidth="2.5" />
            {[-1, -0.4, 0.4, 1].map((a, j) => (
              <path key={j} d={`M${x},${y - 16} q${a * 12},-6 ${a * 18},2`} stroke="#5a8a3a" strokeWidth="2" fill="none" />
            ))}
          </g>
        ))}

        {/* ACTIVE sensor plot (highlighted) */}
        <rect x="370" y="300" width="170" height="120" rx="12" fill="url(#plotA)" stroke="#9BE05B" strokeWidth="1.6" opacity=".95" />
        <circle cx="455" cy="360" r="90" fill="url(#glow)" />

        {/* sensing ripples */}
        {[0, 1, 2].map(i => (
          <circle key={i} className={`ripple ${i ? "r" + (i + 1) : ""}`} cx="455" cy="360" r="70"
            fill="none" stroke="#9BE05B" strokeWidth="1.6" />
        ))}

        {/* PIN — ثابت */}
        <g transform="translate(455,360)">
          <ellipse cx="0" cy="6" rx="13" ry="4" fill="#000" opacity=".35" />
          <path d="M0,-44 C20,-44 22,-22 0,2 C-22,-22 -20,-44 0,-44 Z" fill="#9BE05B" stroke="#1a3c12" strokeWidth="1.5" />
          <circle cx="0" cy="-30" r="11" fill="#0E1C13" />
          <path d="M0,-30 q0,-8 6,-11 q-2,7 -6,11 M0,-30 q0,-8 -6,-11 q2,7 6,11" fill="#9BE05B" />
        </g>
        <text x="455" y="408" textAnchor="middle" fill="#EFE7D2" fontSize="13" fontFamily="IBM Plex Sans Arabic" fontWeight="600">مستشعر غراس · 01</text>
      </svg>

      {/* live overlay */}
      <div className="map-overlay">
        <div className="ttl"><Activity size={14} color="#9BE05B" /> قراءات مباشرة</div>
        <div className="mrow"><span className="lab"><Droplets size={15} color={COLORS.moisture} /> الرطوبة</span>
          <span className="num" style={{ color: COLORS.moisture }}>{Math.round(readings.moisture)}%</span></div>
        <div className="mrow"><span className="lab"><FlaskConical size={15} color={COLORS.salinity} /> الملوحة</span>
          <span className="num" style={{ color: COLORS.salinity }}>{readings.salinity.toFixed(2)}</span></div>
        <div className="mrow"><span className="lab"><Thermometer size={15} color={COLORS.temp} /> الحرارة</span>
          <span className="num" style={{ color: COLORS.temp }}>{Math.round(readings.temp)}°م</span></div>
      </div>
      <div className="coords"><Navigation size={13} color="#9BE05B" /> 24.3643° N, 56.7468° E · صحار، عُمان</div>
    </div>
  );
}

/* ============================ ROBOT AVATAR ============================ */
function GrassBot({ size = 24, blink = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={blink ? "bot-anim" : ""}>
      {/* sprout antenna */}
      <line x1="24" y1="11" x2="24" y2="6" stroke="#6FB23E" strokeWidth="2" strokeLinecap="round" />
      <path d="M24,6 q-5,-1 -6,-5 q5,0 6,5 M24,6 q5,-1 6,-5 q-5,0 -6,5" fill="#9BE05B" />
      {/* head */}
      <rect x="8" y="11" width="32" height="26" rx="9" fill="#162B1D" stroke="#9BE05B" strokeWidth="2" />
      {/* face screen */}
      <rect x="13" y="16" width="22" height="13" rx="5" fill="#0C1812" />
      {/* eyes */}
      <circle className="bot-eye" cx="19" cy="22" r="2.4" fill="#9BE05B" />
      <circle className="bot-eye" cx="29" cy="22" r="2.4" fill="#9BE05B" />
      {/* smile */}
      <path d="M19,32 q5,4 10,0" stroke="#46C2D6" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* ears */}
      <rect x="5" y="20" width="3" height="8" rx="1.5" fill="#6FB23E" />
      <rect x="40" y="20" width="3" height="8" rx="1.5" fill="#6FB23E" />
    </svg>
  );
}

/* ============================ CHAT ============================ */
const SUGGEST = ["وش أفضل محصول للصيف في صحار؟", "اشرح لي قراءة الملوحة الحالية", "وين أقدر أشتري الفحم الحيوي؟", "هل التربة تحتاج ري الحين؟"];

function Chat({ readings }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "assistant", text: "أهلاً! أنا غراس 🌱 مساعدك الزراعي. أقدر أشرح لك قراءات المستشعر، وأقترح محاصيل مناسبة لموسم صحار، وأرشدك لأماكن شراء السماد والفحم الحيوي. وش تحب تعرف؟" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [msgs, loading, open]);

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || loading) return;
    const newMsgs = [...msgs, { role: "user", text: q }];
    setMsgs(newMsgs); setInput(""); setLoading(true);

    const sys = `أنت "غراس" (GRASS)، مساعد ذكي لنظام مراقبة زراعية يعمل بمستشعرات أردوينو في مدينة صحار بسلطنة عُمان، من تطوير طلاب جامعة صحار.
مهامك:
- تشرح قراءات مستشعرات التربة (الرطوبة، الملوحة بوحدة dS/m، الحرارة) بلغة بسيطة وعملية.
- تقترح أفضل المحاصيل حسب الموسم الحالي ومناخ صحار الحار والساحلي (مثلاً المحاصيل الورقية والطماطم والخيار في الشتاء، والبامية واللوبيا والمحاصيل المقاومة للحرارة في الصيف).
- تقترح أنواع أماكن شراء السماد الصناعي والفحم الحيوي مثل المشاتل المحلية والجمعيات الزراعية ومحلات المستلزمات الزراعية في صحار، دون اختلاق أسماء محلات أو عناوين محددة—انصح بالتأكد من المورّد المحلي.
أجب بالعربية بأسلوب ودود ومختصر ومفيد. القراءات الحية الحالية للمستشعر: رطوبة التربة ${Math.round(readings.moisture)}%، ملوحة التربة ${readings.salinity.toFixed(2)} dS/m، حرارة التربة ${Math.round(readings.temp)}°م. التاريخ اليوم: ${new Date().toLocaleDateString("ar")}.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: sys,
          messages: newMsgs.map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      const data = await res.json();
      const reply = (data.content || []).map(c => c.text || "").filter(Boolean).join("\n").trim();
      setMsgs(m => [...m, { role: "assistant", text: reply || "ما قدرت أجيب رد الحين، جرّب مرة ثانية." }]);
    } catch (e) {
      setMsgs(m => [...m, { role: "assistant", text: "صار خلل في الاتصال. تأكد من الشبكة وجرّب مرة ثانية." }]);
    } finally { setLoading(false); }
  }

  return (
    <>
      {open && (
        <div className="chat-panel">
          <div className="chat-head">
            <div className="av"><GrassBot size={26} blink /></div>
            <div><div className="nm gr-display">غراس</div><div className="st"><i />متصل · مساعد زراعي</div></div>
            <button className="chat-x" onClick={() => setOpen(false)}><X size={20} /></button>
          </div>
          <div className="chat-body" ref={bodyRef}>
            {msgs.map((m, i) => <div key={i} className={`msg ${m.role === "user" ? "u" : "a"}`}>{m.text}</div>)}
            {loading && <div className="typing"><i /><i /><i /></div>}
          </div>
          {msgs.length <= 1 && (
            <div className="chips">{SUGGEST.map((s, i) => <span key={i} className="qchip" onClick={() => send(s)}>{s}</span>)}</div>
          )}
          <div className="chat-input">
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()} placeholder="اكتب سؤالك..." />
            <button onClick={() => send()} disabled={loading || !input.trim()}>
              {loading ? <Loader2 size={18} className="spin" /> : <Send size={18} />}
            </button>
          </div>
        </div>
      )}
      <button className="chat-fab" onClick={() => setOpen(o => !o)} title="مساعد غراس">
        {open ? <X size={26} /> : <GrassBot size={34} blink />}
      </button>
    </>
  );
}

/* ============================ PAGES ============================ */
function Home({ readings, go }) {
  const [season, setSeason] = useState("winter");
  const health = soilHealth(readings);
  const sel = SEASONS.find(s => s.id === season);
  const hr = 54, hc = 2 * Math.PI * hr;

  const items = [
    { ic: Droplets, c: COLORS.moisture, t: "رطوبة التربة", d: "يقيس نسبة الماء في التربة لتحديد توقيت الري المثالي وتجنب الإفراط أو الجفاف.", go: "readings" },
    { ic: FlaskConical, c: COLORS.salinity, t: "ملوحة التربة", d: "يتابع مستوى الأملاح الذائبة، عامل حاسم لصحة الجذور خاصة في المناطق الساحلية.", go: "readings" },
    { ic: MapPin, c: COLORS.temp, t: "موقع المستشعر", d: "تابع موقع وحدة الاستشعار في حقل صحار على الخريطة مع نطاق التغطية لحظياً.", go: "map" },
  ];
  const bars = [
    { k: "الرطوبة", v: health.parts.moisture, c: COLORS.moisture },
    { k: "الملوحة", v: health.parts.salinity, c: COLORS.salinity },
    { k: "الحرارة", v: health.parts.temp, c: COLORS.temp },
  ];

  return (
    <div className="gr-page">
      <section className="hero">
        <div className="eyebrow"><span className="ln" />مشروع طلابي · جامعة صحار<span className="ln" /></div>
        <h2 className="gr-display">نزرع البيانات<br />ونحصد <span className="grow">أرضاً أذكى</span></h2>
        <p>غراس نظام مراقبة زراعية يعمل بمستشعرات أردوينو، يتابع رطوبة التربة وملوحتها وحرارتها لحظة بلحظة في صحار، ويترجمها لقرارات زراعية عملية بمساعدة الذكاء الاصطناعي.</p>
        <div className="hero-cta">
          <button className="btn btn-pri" onClick={() => go("readings")}><Activity size={18} />شوف القراءات الحية</button>
          <button className="btn btn-gho" onClick={() => go("map")}><MapPin size={18} />موقع المستشعر</button>
        </div>
      </section>

      {/* INTERACTIVE STAGE */}
      <div className="home-stage">
        <SoilScene readings={readings} />
        <div className="hero-side">
          <div className="score-card">
            <svg width="128" height="128" viewBox="0 0 128 128" style={{ flex: "0 0 128px" }}>
              <circle cx="64" cy="64" r={hr} fill="none" stroke="rgba(155,224,91,.08)" strokeWidth="11" />
              <circle cx="64" cy="64" r={hr} fill="none" stroke={health.verdict.c} strokeWidth="11" strokeLinecap="round"
                strokeDasharray={hc} strokeDashoffset={hc * (1 - health.total / 100)} transform="rotate(-90 64 64)"
                style={{ transition: "stroke-dashoffset .9s ease", filter: `drop-shadow(0 0 6px ${health.verdict.c}66)` }} />
              <text x="64" y="60" textAnchor="middle" fontSize="32" fontWeight="700" fill="#EFE7D2" fontFamily="IBM Plex Sans Arabic">{health.total}</text>
              <text x="64" y="80" textAnchor="middle" fontSize="11" fill="#7C9A83" fontFamily="IBM Plex Sans Arabic">من ١٠٠</text>
            </svg>
            <div className="score-meta">
              <h4>صحة التربة الآن</h4>
              <div className="score-verdict" style={{ color: health.verdict.c }}>{health.verdict.t}</div>
              <div className="score-sub">مؤشر محسوب لحظياً من الرطوبة والملوحة والحرارة معاً.</div>
            </div>
          </div>
          <div className="score-card">
            <div className="mini-bars">
              {bars.map((b, i) => (
                <div className="mbar" key={i}>
                  <span style={{ width: 52 }}>{b.k}</span>
                  <span className="track"><span className="fill" style={{ width: `${b.v}%`, background: b.c }} /></span>
                  <span style={{ width: 34, textAlign: "left", color: b.c, fontWeight: 600 }}>{b.v}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CROP EXPLORER */}
      <div className="crop-card">
        <div className="eyebrow"><span className="ln" />مستكشف المحاصيل</div>
        <h3 className="gr-display" style={{ fontSize: 26, margin: "4px 0 0" }}>وش أزرع في صحار؟</h3>
        <div className="season-tabs">
          {SEASONS.map(s => (
            <button key={s.id} className={`stab ${season === s.id ? "on" : ""}`} onClick={() => setSeason(s.id)}>
              <Sun size={16} />{s.name}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 13, color: "var(--mute)", marginBottom: 16 }}>{sel.months}</div>
        <div className="crop-body">
          <div className="crop-chips">
            {sel.crops.map((c, i) => (
              <span key={`${season}-${i}`} className="crop-chip" style={{ animationDelay: `${i * 0.05}s` }}>{c}</span>
            ))}
          </div>
          <div className="crop-tip"><Sparkles size={15} color="#9BE05B" style={{ verticalAlign: "-2px", marginLeft: 6 }} />{sel.tip}</div>
        </div>
      </div>

      {/* FEATURE CARDS — clickable */}
      <div className="grid3">
        {items.map((it, i) => {
          const Icon = it.ic;
          return (
            <div className="card clickable" key={i} onClick={() => go(it.go)} role="button">
              <div className="ic" style={{ background: `${it.c}1A`, color: it.c }}><Icon size={24} /></div>
              <h3 className="gr-display">{it.t}</h3><p>{it.d}</p>
              <span className="go-arrow"><Navigation size={16} /></span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Readings({ readings, hist }) {
  return (
    <div className="gr-page">
      <div className="sec-head">
        <div className="eyebrow"><span className="ln" />البيانات الحية</div>
        <h2 className="gr-display">قراءات المستشعر</h2>
        <p>تتحدّث القيم تلقائياً كل لحظة. كل بطاقة تعرض القراءة الحالية وحالتها واتجاهها خلال آخر فترة.</p>
      </div>
      <div className="sensors">
        <SensorCard metric="moisture" value={readings.moisture} hist={hist.moisture} icon={Droplets} name="رطوبة التربة" unit="نسبة مئوية" fracMax={100} />
        <SensorCard metric="salinity" value={readings.salinity} hist={hist.salinity} icon={FlaskConical} name="ملوحة التربة" unit="deciSiemens / متر" fracMax={5} />
        <SensorCard metric="temp" value={readings.temp} hist={hist.temp} icon={Thermometer} name="حرارة التربة" unit="درجة مئوية" fracMax={50} />
      </div>
      <div style={{ marginTop: 22, display: "flex", gap: 10, alignItems: "center", color: "var(--mute)", fontSize: 13 }}>
        <Info size={15} color="#F0995A" /> القيم المعروضة بيانات تجريبية للعرض. عند ربط الأردوينو الفعلي ستُستبدل بالقراءات الحقيقية.
      </div>
    </div>
  );
}

function MapPage({ readings }) {
  return (
    <div className="gr-page">
      <div className="sec-head">
        <div className="eyebrow"><span className="ln" />الموقع الجغرافي</div>
        <h2 className="gr-display">خريطة المستشعر</h2>
        <p>موقع وحدة الاستشعار في حقل بمدينة صحار. الحلقات المتحركة تمثّل نطاق التغطية، والبطاقة تعرض القراءات لحظياً.</p>
      </div>
      <FarmMap readings={readings} />
    </div>
  );
}

function About() {
  const steps = [
    { n: "١", t: "الاستشعار", d: "تجمع مستشعرات الرطوبة والملوحة والحرارة قراءات من التربة على فترات منتظمة." },
    { n: "٢", t: "المعالجة", d: "تعالج لوحة الأردوينو القراءات وترسلها إلى الموقع لعرضها بشكل مباشر." },
    { n: "٣", t: "التصوّر", d: "تظهر البيانات على شكل مؤشرات ورسوم بيانية وخريطة تفاعلية سهلة القراءة." },
    { n: "٤", t: "القرار", d: "يحوّل مساعد غراس الذكي القراءات إلى توصيات ري وتسميد واختيار محاصيل." },
  ];
  const spec = [
    { k: "المتحكم", v: "Arduino" }, { k: "رطوبة التربة", v: "Capacitive" },
    { k: "ملوحة التربة", v: "EC Sensor" }, { k: "الحرارة", v: "DS18B20" },
    { k: "الموقع", v: "صحار، عُمان" }, { k: "الفريق", v: "طلاب جامعة صحار" },
  ];
  return (
    <div className="gr-page">
      <div className="sec-head">
        <div className="eyebrow"><span className="ln" />عن المشروع</div>
        <h2 className="gr-display">غراس · زراعة أذكى لصحار</h2>
        <p>مشروع طلابي من جامعة صحار يهدف إلى تبسيط الزراعة الدقيقة عبر مستشعرات منخفضة التكلفة ومساعد ذكي يفهم الأرض ويتكلم لغة المزارع.</p>
      </div>
      <div className="about-grid">
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step" key={i}>
              <div className="n">{s.n}</div>
              <div><h4 className="gr-display">{s.t}</h4><p>{s.d}</p></div>
            </div>
          ))}
        </div>
        <div className="spec">
          <h4 className="gr-display"><Cpu size={18} color="#9BE05B" /> المواصفات التقنية</h4>
          {spec.map((s, i) => <div className="srow" key={i}><span className="k">{s.k}</span><span className="v">{s.v}</span></div>)}
        </div>
      </div>
    </div>
  );
}

/* ============================ APP ============================ */
export default function App() {
  const [page, setPage] = useState("home");
  const [readings, setReadings] = useState({ moisture: 44, salinity: 1.8, temp: 32 });
  const [hist, setHist] = useState({
    moisture: seedHistory("moisture", 44), salinity: seedHistory("salinity", 1.8), temp: seedHistory("temp", 32),
  });

  useEffect(() => {
    const id = setInterval(() => {
      setReadings(r => {
        const nr = { moisture: nextVal("moisture", r.moisture), salinity: nextVal("salinity", r.salinity), temp: nextVal("temp", r.temp) };
        setHist(h => ({
          moisture: [...h.moisture.slice(1), { i: h.moisture.length, v: +nr.moisture.toFixed(2) }],
          salinity: [...h.salinity.slice(1), { i: h.salinity.length, v: +nr.salinity.toFixed(2) }],
          temp: [...h.temp.slice(1), { i: h.temp.length, v: +nr.temp.toFixed(2) }],
        }));
        return nr;
      });
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const nav = [
    { id: "home", t: "الرئيسية", ic: HomeIcon }, { id: "map", t: "الخريطة", ic: MapIcon },
    { id: "readings", t: "القراءات", ic: Activity }, { id: "about", t: "عن المشروع", ic: Info },
  ];

  return (
    <div className="grass-root" dir="rtl">
      <style>{CSS}</style>
      <div className="gr-wrap">
        <nav className="gr-nav">
          <div className="gr-logo">
            <div className="mark"><Sprout size={22} color="#9BE05B" /></div>
            <div><h1 className="gr-display">غراس</h1><small>GRASS · SOHAR</small></div>
          </div>
          <div className="gr-links">
            {nav.map(n => {
              const Icon = n.ic;
              return <button key={n.id} className={`gr-link ${page === n.id ? "on" : ""}`} onClick={() => setPage(n.id)}>
                <Icon size={16} />{n.t}</button>;
            })}
          </div>
          <div className="gr-demo"><i />وضع تجريبي</div>
        </nav>

        {page === "home" && <Home readings={readings} go={setPage} />}
        {page === "map" && <MapPage readings={readings} />}
        {page === "readings" && <Readings readings={readings} hist={hist} />}
        {page === "about" && <About />}

        <div className="foot gr-display">غراس · مشروع طلابي من جامعة صحار 🌱 سلطنة عُمان</div>
      </div>

      <Chat readings={readings} />
    </div>
  );
}
