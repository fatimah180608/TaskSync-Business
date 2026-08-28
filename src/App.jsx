import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  Activity, AlertCircle, Bell, CalendarDays, Check, CheckSquare, ChevronRight,
  Circle, ClipboardList, Clock3, FileText, FolderKanban, Home, LayoutDashboard,
  ListTodo, Menu, MessageCircle, MoreHorizontal, Plus, Search, Settings,
  ShieldCheck, Sparkles, Target, Users, X, Zap, LogOut, UserPlus, Trash2,
  RotateCcw, Paperclip, CheckCircle2, CircleDot, SlidersHorizontal
} from "lucide-react";

const KEY = "tasksync-data-v1";

const seed = {
  user: { name: "Siti Fatimah", role: "Admin", initials: "SF" },
  projects: [
    { id: 1, name: "Website Redesign", color: "indigo", progress: 72, client: "TaskSync Internal", due: "2026-09-18" },
    { id: 2, name: "Mobile App", color: "cyan", progress: 48, client: "Product Team", due: "2026-10-02" },
    { id: 3, name: "Marketing Campaign", color: "violet", progress: 61, client: "Growth Team", due: "2026-09-28" }
  ],
  tasks: [
    { id: 1, title: "Finalisasi desain landing page", project: "Website Redesign", assignee: "Siti Fatimah", priority: "High", status: "In Progress", due: "2026-09-02", checklist: [{text:"Hero section",done:true},{text:"CTA",done:false}], recurring:false, comments:2 },
    { id: 2, title: "Review komponen dashboard", project: "Website Redesign", assignee: "Andi", priority: "Medium", status: "Completed", due: "2026-08-28", checklist: [{text:"Review UI",done:true}], recurring:false, comments:4 },
    { id: 3, title: "Buat dokumentasi API", project: "Mobile App", assignee: "Rina", priority: "Urgent", status: "Overdue", due: "2026-08-25", checklist: [{text:"Endpoint list",done:false},{text:"Example",done:false}], recurring:false, comments:1 },
    { id: 4, title: "Susun konten Instagram", project: "Marketing Campaign", assignee: "Budi", priority: "Low", status: "In Progress", due: "2026-09-05", checklist: [{text:"Caption",done:true},{text:"Visual",done:false}], recurring:true, comments:0 },
    { id: 5, title: "Meeting sprint mingguan", project: "Website Redesign", assignee: "Siti Fatimah", priority: "Medium", status: "Waiting", due: "2026-09-01", checklist: [], recurring:true, comments:3 },
    { id: 6, title: "Testing form registrasi", project: "Mobile App", assignee: "Siti Fatimah", priority: "High", status: "In Progress", due: "2026-09-04", checklist: [{text:"Mobile",done:false},{text:"Desktop",done:true}], recurring:false, comments:2 }
  ],
  members: [
    {id:1,name:"Siti Fatimah",role:"Admin",department:"Management",initials:"SF",tasks:18},
    {id:2,name:"Andi Pratama",role:"Member",department:"Development",initials:"AP",tasks:14},
    {id:3,name:"Rina Putri",role:"Member",department:"Development",initials:"RP",tasks:11},
    {id:4,name:"Budi Santoso",role:"Member",department:"Marketing",initials:"BS",tasks:9}
  ],
  notifications: [
    {id:1,title:"Task mendekati deadline",text:"Finalisasi desain landing page jatuh tempo 2 September.",time:"5 menit lalu",read:false},
    {id:2,title:"Task selesai",text:"Andi menyelesaikan Review komponen dashboard.",time:"1 jam lalu",read:false},
    {id:3,title:"Komentar baru",text:"Rina menambahkan komentar pada Dokumentasi API.",time:"3 jam lalu",read:true}
  ],
  activities: [
    "Siti Fatimah mengubah status Finalisasi desain landing page menjadi In Progress",
    "Andi menyelesaikan Review komponen dashboard",
    "Rina menambahkan komentar pada Dokumentasi API",
    "Budi memperbarui checklist Susun konten Instagram"
  ],
  settings: { company:"TaskSync", email:"hello@tasksync.app", notifications:true, compact:false }
};

function loadData() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : seed;
  } catch { return seed; }
}
function useData() {
  const [data, setData] = useState(loadData);
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(data)), [data]);
  return [data, setData];
}

const nav = [
  ["Dashboard","/",LayoutDashboard],
  ["My Tasks","/mytasks",ListTodo],
  ["Todo","/todo",CheckSquare],
  ["Tasks","/tasks",ClipboardList],
  ["Projects","/projects",FolderKanban],
  ["Kanban Board","/kanban",CircleDot],
  ["Calendar","/calendar",CalendarDays],
  ["Team","/team",Users],
  ["Milestones","/milestones",Target],
  ["Approvals","/approvals",ShieldCheck],
  ["Notifications","/notifications",Bell],
  ["Activity Log","/activity",Activity],
  ["Search","/search",Search],
  ["Settings","/settings",Settings]
];

const priorityMeta = {
  Low:{dot:"🔵", cls:"bg-blue-50 text-blue-700 ring-blue-100"},
  Medium:{dot:"🟡", cls:"bg-yellow-50 text-yellow-700 ring-yellow-100"},
  High:{dot:"🟠", cls:"bg-orange-50 text-orange-700 ring-orange-100"},
  Urgent:{dot:"🔴", cls:"bg-red-50 text-red-700 ring-red-100"}
};

function Badge({children, tone="slate"}) {
  const map={slate:"bg-slate-100 text-slate-600",green:"bg-emerald-50 text-emerald-700",blue:"bg-blue-50 text-blue-700",orange:"bg-orange-50 text-orange-700",red:"bg-red-50 text-red-700",purple:"bg-violet-50 text-violet-700"};
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${map[tone]}`}>{children}</span>
}
function Priority({value}) {
  const m=priorityMeta[value]||priorityMeta.Medium;
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${m.cls}`}>{m.dot} {value}</span>
}
function Status({value}) {
  const tone=value==="Completed"?"green":value==="Overdue"?"red":value==="In Progress"?"blue":"slate";
  return <Badge tone={tone}>{value}</Badge>
}
function ProgressBar({value}) {
  return <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" style={{width:`${value}%`}}/></div>
}
function Avatar({name, size="md"}) {
  const initials=name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
  const s=size==="sm"?"h-7 w-7 text-[10px]":"h-9 w-9 text-xs";
  return <div className={`${s} grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 font-bold text-white ring-2 ring-white`}>{initials}</div>
}
function Button({children,onClick,variant="primary",className="",type="button"}) {
  const styles={primary:"bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm",secondary:"border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",ghost:"text-slate-600 hover:bg-slate-100",danger:"bg-red-50 text-red-600 hover:bg-red-100"};
  return <button type={type} onClick={onClick} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${styles[variant]} ${className}`}>{children}</button>
}

function Layout({data,setData,children}) {
  const [mobile,setMobile]=useState(false);
  const [notifOpen,setNotifOpen]=useState(false);
  const [search,setSearch]=useState("");
  const location=useLocation(), navigate=useNavigate();
  const unread=data.notifications.filter(n=>!n.read).length;
  const filtered=data.tasks.filter(t=>t.title.toLowerCase().includes(search.toLowerCase()));
  function markAll(){setData(d=>({...d,notifications:d.notifications.map(n=>({...n,read:true}))}));}
  return <div className="min-h-screen gradient-bg">
    <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white/95 px-4 py-5 shadow-soft transition-transform lg:translate-x-0 ${mobile?"translate-x-0":"-translate-x-full"}`}>
      <div className="flex items-center justify-between px-3 pb-6">
        <Link to="/" className="flex items-center gap-3" onClick={()=>setMobile(false)}>
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-400 text-white shadow-lg"><Zap size={22}/></div>
          <div><div className="text-xl font-black tracking-tight">Task<span className="text-indigo-600">Sync</span></div><div className="text-[11px] font-medium text-slate-400">Business Workspace</div></div>
        </Link>
        <button className="lg:hidden" onClick={()=>setMobile(false)}><X/></button>
      </div>
      <div className="mb-4 rounded-2xl bg-slate-50 p-3">
        <div className="flex items-center gap-3"><Avatar name={data.user.name}/><div className="min-w-0"><p className="truncate text-sm font-bold">{data.user.name}</p><p className="text-xs text-slate-400">{data.user.role}</p></div></div>
      </div>
      <nav className="space-y-1 overflow-y-auto pb-5 lg:max-h-[calc(100vh-180px)]">
        {nav.map(([label,path,Icon])=><Link key={path} to={path} onClick={()=>setMobile(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${location.pathname===path?"bg-indigo-50 text-indigo-700":"text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}><Icon size={18}/>{label}{label==="Notifications"&&unread>0?<span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[10px] text-white">{unread}</span>:null}</Link>)}
      </nav>
    </aside>
    {mobile&&<div className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden" onClick={()=>setMobile(false)}/>}
    <main className="lg:pl-72">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="flex h-20 items-center gap-3 px-4 sm:px-6">
          <button className="rounded-xl p-2 hover:bg-slate-100 lg:hidden" onClick={()=>setMobile(true)}><Menu/></button>
          <div className="relative max-w-xl flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==="Enter"&&navigate("/search")} placeholder="Cari task, project, anggota..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"/>
            {search&&<div className="absolute left-0 right-0 top-12 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">{filtered.slice(0,4).map(t=><button key={t.id} onClick={()=>{navigate("/tasks");setSearch("")}} className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-slate-50"><CircleDot size={16} className="text-indigo-500"/><span className="text-sm">{t.title}</span></button>)}</div>}
          </div>
          <div className="relative">
            <button onClick={()=>setNotifOpen(v=>!v)} className="relative rounded-xl border border-slate-200 bg-white p-2.5 hover:bg-slate-50"><Bell size={19}/>{unread>0&&<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"/>}</button>
            {notifOpen&&<div className="absolute right-0 top-12 w-80 rounded-2xl border border-slate-200 bg-white p-3 shadow-soft">
              <div className="flex items-center justify-between px-2 py-2"><b>Notifikasi</b><button onClick={markAll} className="text-xs font-semibold text-indigo-600">Tandai dibaca</button></div>
              {data.notifications.slice(0,3).map(n=><button key={n.id} onClick={()=>navigate("/notifications")} className={`w-full rounded-xl p-3 text-left ${!n.read?"bg-indigo-50/70":"hover:bg-slate-50"}`}><p className="text-sm font-bold">{n.title}</p><p className="mt-1 text-xs text-slate-500">{n.text}</p><p className="mt-1 text-[10px] text-slate-400">{n.time}</p></button>)}
            </div>}
          </div>
          <Avatar name={data.user.name}/>
        </div>
      </header>
      <div className="mx-auto max-w-[1500px] p-4 sm:p-6">{children}</div>
    </main>
  </div>
}

function Dashboard({data}) {
  const total=data.tasks.length+114, completed=86, inProgress=20, overdue=8, waiting=6;
  const upcoming=data.tasks.filter(t=>t.status!=="Completed").slice(0,4);
  return <div className="space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="mb-1 text-sm font-semibold text-indigo-600">Good morning, {data.user.name.split(" ")[0]} 👋</p><h1 className="text-3xl font-black tracking-tight sm:text-4xl">Workspace overview</h1><p className="mt-1 text-sm text-slate-500">Pantau pekerjaan dan produktivitas tim TaskSync.</p></div>
      <Button onClick={()=>document.getElementById("quick")?.scrollIntoView({behavior:"smooth"})}><Plus size={18}/> Buat Task</Button>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Stat title="TOTAL TASK" value={total} icon={ClipboardList} note="+12% bulan ini"/>
      <Stat title="COMPLETED" value={completed} icon={CheckCircle2} note="72% selesai" tone="green"/>
      <Stat title="IN PROGRESS" value={inProgress} icon={Clock3} note="Sedang dikerjakan" tone="blue"/>
      <Stat title="OVERDUE" value={overdue} icon={AlertCircle} note="Perlu perhatian" tone="red"/>
    </div>
    <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
        <div className="mb-6 flex items-center justify-between"><div><h2 className="text-lg font-black">Project Progress</h2><p className="text-sm text-slate-400">Ringkasan proyek aktif</p></div><Badge tone="purple">72%</Badge></div>
        <div className="mb-6"><div className="mb-2 flex justify-between text-sm"><span className="font-semibold">Website Redesign</span><b>72%</b></div><ProgressBar value={72}/></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[["Tasks","120"],["Completed","86"],["In Progress","20"],["Overdue","8"]].map(([a,b])=><div key={a} className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-400">{a}</p><p className="mt-1 text-2xl font-black">{b}</p></div>)}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <MiniChart title="Burndown" values={[90,78,72,61,55,48,38]}/>
          <MiniChart title="Task distribution" values={[30,45,25,55,40,65,50]}/>
        </div>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-black">Upcoming deadlines</h2><p className="text-sm text-slate-400">Tugas terdekat</p></div><Link className="text-sm font-bold text-indigo-600" to="/tasks">Lihat semua</Link></div>
        <div className="space-y-3">{upcoming.map(t=><div key={t.id} className="rounded-2xl border border-slate-100 p-3"><div className="flex gap-3"><Avatar name={t.assignee} size="sm"/><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{t.title}</p><div className="mt-2 flex flex-wrap items-center gap-2"><Priority value={t.priority}/><span className="text-xs text-slate-400">Due {t.due}</span></div></div></div></div>)}</div>
      </section>
    </div>
    <div id="quick" className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft"><h2 className="mb-4 text-lg font-black">Team workload</h2>{data.members.map(m=><div key={m.id} className="mb-4"><div className="mb-2 flex items-center justify-between"><div className="flex items-center gap-2"><Avatar name={m.name} size="sm"/><span className="text-sm font-semibold">{m.name}</span></div><span className="text-xs text-slate-400">{m.tasks} tasks</span></div><ProgressBar value={Math.min(m.tasks*5,100)}/></div>)}</section>
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft"><h2 className="mb-4 text-lg font-black">Recent activity</h2>{data.activities.slice(0,4).map((a,i)=><div key={i} className="flex gap-3 border-b border-slate-100 py-3 last:border-0"><div className="mt-1 h-2.5 w-2.5 rounded-full bg-indigo-500"/><p className="text-sm text-slate-600">{a}</p></div>)}</section>
    </div>
  </div>
}
function Stat({title,value,icon:Icon,note,tone="indigo"}) {
  const iconClass={indigo:"bg-indigo-50 text-indigo-600",green:"bg-emerald-50 text-emerald-600",blue:"bg-blue-50 text-blue-600",red:"bg-red-50 text-red-600"}[tone];
  return <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft"><div className="flex items-center justify-between"><div className={`grid h-11 w-11 place-items-center rounded-2xl ${iconClass}`}><Icon size={21}/></div><MoreHorizontal size={18} className="text-slate-300"/></div><p className="mt-4 text-xs font-bold tracking-wider text-slate-400">{title}</p><p className="mt-1 text-3xl font-black">{value}</p><p className="mt-1 text-xs text-slate-400">{note}</p></div>
}
function MiniChart({title,values}) {
  return <div className="rounded-2xl bg-slate-50 p-4"><div className="mb-3 flex justify-between"><span className="text-sm font-bold">{title}</span><Activity size={15} className="text-slate-400"/></div><div className="flex h-24 items-end gap-2">{values.map((v,i)=><div key={i} className="flex-1 rounded-t-lg bg-indigo-200 transition hover:bg-indigo-400" style={{height:`${v}%`}}/>)}</div></div>
}

function Tasks({data,setData,myOnly=false}) {
  const [status,setStatus]=useState("All"), [priority,setPriority]=useState("All"), [show,setShow]=useState(false);
  const list=data.tasks.filter(t=>(!myOnly||t.assignee===data.user.name)&&(status==="All"||t.status===status)&&(priority==="All"||t.priority===priority));
  function addTask(e){
    e.preventDefault(); const f=new FormData(e.currentTarget);
    const task={id:Date.now(),title:f.get("title"),project:f.get("project"),assignee:data.user.name,priority:f.get("priority"),status:"In Progress",due:f.get("due"),checklist:[],recurring:false,comments:0};
    setData(d=>({...d,tasks:[task,...d.tasks],activities:[`${d.user.name} membuat task ${task.title}`,...d.activities]})); setShow(false); e.currentTarget.reset();
  }
  function update(id,patch){setData(d=>({...d,tasks:d.tasks.map(t=>t.id===id?{...t,...patch}:t),activities:[`${d.user.name} memperbarui task`,...d.activities]}))}
  function remove(id){setData(d=>({...d,tasks:d.tasks.filter(t=>t.id!==id)}))}
  return <div className="space-y-5">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-semibold text-indigo-600">{myOnly?"Personal workspace":"Task management"}</p><h1 className="text-3xl font-black">{myOnly?"My Tasks":"All Tasks"}</h1><p className="mt-1 text-sm text-slate-500">{myOnly?"Tugas yang ditugaskan kepada kamu.":"Kelola seluruh pekerjaan tim TaskSync."}</p></div><Button onClick={()=>setShow(true)}><Plus size={18}/> Tambah Task</Button></div>
    <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-soft">
      <SlidersHorizontal size={18} className="m-2 text-slate-400"/>
      {["All","In Progress","Completed","Overdue","Waiting"].map(s=><button key={s} onClick={()=>setStatus(s)} className={`rounded-xl px-3 py-2 text-xs font-bold ${status===s?"bg-indigo-600 text-white":"bg-slate-50 text-slate-500"}`}>{s==="All"?"Semua":s}</button>)}
      <select value={priority} onChange={e=>setPriority(e.target.value)} className="rounded-xl border border-slate-200 px-3 text-xs font-semibold"><option>All</option><option>Low</option><option>Medium</option><option>High</option><option>Urgent</option></select>
    </div>
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      <div className="hidden grid-cols-[1fr_150px_130px_130px_120px_45px] gap-3 border-b bg-slate-50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-400 md:grid"><span>Task</span><span>Assignee</span><span>Priority</span><span>Status</span><span>Deadline</span><span/></div>
      {list.map(t=><div key={t.id} className="grid gap-3 border-b border-slate-100 px-5 py-4 last:border-0 md:grid-cols-[1fr_150px_130px_130px_120px_45px] md:items-center">
        <div><div className="flex items-center gap-2"><button onClick={()=>update(t.id,{status:t.status==="Completed"?"In Progress":"Completed"})} className={`grid h-5 w-5 place-items-center rounded-md border ${t.status==="Completed"?"border-emerald-500 bg-emerald-500 text-white":"border-slate-300"}`}>{t.status==="Completed"&&<Check size={13}/>}</button><p className={`text-sm font-bold ${t.status==="Completed"?"text-slate-400 line-through":""}`}>{t.title}</p></div><p className="ml-7 mt-1 text-xs text-slate-400">{t.project}{t.recurring?" · ↻ berulang":""}</p></div>
        <div className="flex items-center gap-2"><Avatar name={t.assignee} size="sm"/><span className="text-xs font-semibold">{t.assignee}</span></div><Priority value={t.priority}/><Status value={t.status}/><span className={`text-xs font-semibold ${t.status==="Overdue"?"text-red-600":"text-slate-500"}`}>{t.due}</span><button onClick={()=>remove(t.id)} className="rounded-lg p-2 text-slate-300 hover:bg-red-50 hover:text-red-500"><Trash2 size={16}/></button>
      </div>)}
      {list.length===0&&<div className="p-12 text-center text-sm text-slate-400">Tidak ada task yang cocok.</div>}
    </section>
    {show&&<Modal title="Tambah Task" onClose={()=>setShow(false)}><form onSubmit={addTask} className="space-y-4"><Field label="Nama task" name="title" placeholder="Contoh: Buat halaman login" required/><div className="grid gap-4 sm:grid-cols-2"><Field label="Project" name="project" placeholder="Website Redesign" required/><Field label="Deadline" name="due" type="date" required/><Select label="Prioritas" name="priority" options={["Low","Medium","High","Urgent"]}/></div><div className="flex justify-end gap-2"><Button variant="secondary" onClick={()=>setShow(false)}>Batal</Button><Button type="submit">Simpan Task</Button></div></form></Modal>}
  </div>
}
function Field({label,name,type="text",placeholder,required,value,onChange}) {return <label className="block"><span className="mb-1.5 block text-xs font-bold text-slate-500">{label}</span><input name={name} type={type} placeholder={placeholder} required={required} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-400"/></label>}
function Select({label,name,options}){return <label className="block"><span className="mb-1.5 block text-xs font-bold text-slate-500">{label}</span><select name={name} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm">{options.map(o=><option key={o}>{o}</option>)}</select></label>}
function Modal({title,onClose,children}){return <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4"><div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-black">{title}</h2><button onClick={onClose} className="rounded-xl p-2 hover:bg-slate-100"><X size={18}/></button></div>{children}</div></div>}

function Todo({data,setData}) {
  const [text,setText]=useState(""), [priority,setPriority]=useState("Medium");
  const todos=data.tasks.filter(t=>t.assignee===data.user.name);
  function add(){if(!text.trim())return; const t={id:Date.now(),title:text,project:"Personal Todo",assignee:data.user.name,priority,status:"In Progress",due:"-",checklist:[],recurring:false,comments:0};setData(d=>({...d,tasks:[t,...d.tasks]}));setText("")}
  return <div className="mx-auto max-w-4xl space-y-5"><div><p className="text-sm font-semibold text-indigo-600">Quick productivity</p><h1 className="text-3xl font-black">Todo List</h1><p className="text-sm text-slate-500">Tersimpan otomatis di localStorage browser.</p></div><div className="rounded-3xl border bg-white p-5 shadow-soft"><div className="flex gap-2"><input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Tambahkan todo..." className="flex-1 rounded-xl border px-4 py-3 outline-none focus:border-indigo-400"/><select value={priority} onChange={e=>setPriority(e.target.value)} className="hidden rounded-xl border px-3 sm:block">{Object.keys(priorityMeta).map(p=><option key={p}>{p}</option>)}</select><Button onClick={add}><Plus size={18}/></Button></div><div className="mt-5 space-y-2">{todos.map(t=><div key={t.id} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3"><button onClick={()=>setData(d=>({...d,tasks:d.tasks.map(x=>x.id===t.id?{...x,status:x.status==="Completed"?"In Progress":"Completed"}:x)}))} className={`grid h-7 w-7 place-items-center rounded-full ${t.status==="Completed"?"bg-emerald-500 text-white":"border-2 border-slate-300"}`}>{t.status==="Completed"&&<Check size={15}/>}</button><span className={`flex-1 text-sm font-semibold ${t.status==="Completed"?"line-through text-slate-400":""}`}>{t.title}</span><Priority value={t.priority}/></div>)}</div></div></div>
}
function Projects({data}){return <div className="space-y-5"><div><p className="text-sm font-semibold text-indigo-600">Workspace</p><h1 className="text-3xl font-black">Projects</h1><p className="text-sm text-slate-500">Kelola project dan progress pekerjaan.</p></div><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{data.projects.map(p=><div key={p.id} className="rounded-3xl border bg-white p-5 shadow-soft"><div className="flex items-start justify-between"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><FolderKanban/></div><Badge tone="purple">{p.progress}%</Badge></div><h2 className="mt-5 text-lg font-black">{p.name}</h2><p className="mt-1 text-sm text-slate-400">{p.client}</p><div className="mt-5 flex justify-between text-xs font-semibold"><span>Progress</span><span>{p.progress}%</span></div><div className="mt-2"><ProgressBar value={p.progress}/></div><div className="mt-5 flex items-center justify-between text-xs text-slate-400"><span>Deadline</span><b className="text-slate-600">{p.due}</b></div></div>)}</div></div>}
function Kanban({data,setData}){const cols=["Waiting","In Progress","Completed","Overdue"]; function move(id,status){setData(d=>({...d,tasks:d.tasks.map(t=>t.id===id?{...t,status}:t)}))}return <div className="space-y-5"><div><p className="text-sm font-semibold text-indigo-600">Visual workflow</p><h1 className="text-3xl font-black">Kanban Board</h1><p className="text-sm text-slate-500">Pindahkan task antar status dengan tombol.</p></div><div className="grid gap-4 xl:grid-cols-4">{cols.map(c=><div key={c} className="min-h-80 rounded-3xl border bg-slate-100/70 p-3"><div className="mb-3 flex items-center justify-between px-2"><h3 className="text-sm font-black">{c}</h3><Badge>{data.tasks.filter(t=>t.status===c).length}</Badge></div>{data.tasks.filter(t=>t.status===c).map(t=><div key={t.id} className="mb-3 rounded-2xl border bg-white p-4 shadow-sm"><p className="text-sm font-bold">{t.title}</p><div className="mt-3 flex items-center justify-between"><Priority value={t.priority}/><Avatar name={t.assignee} size="sm"/></div><select value={t.status} onChange={e=>move(t.id,e.target.value)} className="mt-3 w-full rounded-lg border px-2 py-1 text-xs"><option>Waiting</option><option>In Progress</option><option>Completed</option><option>Overdue</option></select></div>)}</div>)}</div></div>}
function Team({data,setData}){const [show,setShow]=useState(false);function add(e){e.preventDefault();const f=new FormData(e.currentTarget);const name=f.get("name");setData(d=>({...d,members:[...d.members,{id:Date.now(),name,role:"Member",department:f.get("department"),initials:name.split(" ").map(x=>x[0]).join("").slice(0,2),tasks:0}]}));setShow(false)}return <div className="space-y-5"><div className="flex justify-between"><div><p className="text-sm font-semibold text-indigo-600">People</p><h1 className="text-3xl font-black">Team Management</h1><p className="text-sm text-slate-500">Kelola anggota dan beban kerja.</p></div><Button onClick={()=>setShow(true)}><UserPlus size={18}/> Tambah Anggota</Button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{data.members.map(m=><div key={m.id} className="rounded-3xl border bg-white p-5 shadow-soft"><Avatar name={m.name}/><h2 className="mt-4 font-black">{m.name}</h2><p className="text-xs text-slate-400">{m.role} · {m.department}</p><div className="mt-5 flex justify-between text-xs"><span className="text-slate-400">Assigned tasks</span><b>{m.tasks}</b></div><div className="mt-2"><ProgressBar value={Math.min(m.tasks*5,100)}/></div></div>)}</div>{show&&<Modal title="Tambah Anggota" onClose={()=>setShow(false)}><form onSubmit={add} className="space-y-4"><Field label="Nama" name="name" placeholder="Nama anggota" required/><Field label="Department" name="department" placeholder="Development" required/><div className="flex justify-end"><Button type="submit">Tambah</Button></div></form></Modal>}</div>}
function Notifications({data,setData}){function read(id){setData(d=>({...d,notifications:d.notifications.map(n=>n.id===id?{...n,read:true}:n)}))}return <div className="mx-auto max-w-4xl space-y-5"><div className="flex justify-between"><div><p className="text-sm font-semibold text-indigo-600">Updates</p><h1 className="text-3xl font-black">Notifications</h1><p className="text-sm text-slate-500">Klik notifikasi untuk menandainya sebagai dibaca.</p></div><Button variant="secondary" onClick={()=>setData(d=>({...d,notifications:d.notifications.map(n=>({...n,read:true}))}))}><Check size={17}/> Tandai semua</Button></div><div className="space-y-3">{data.notifications.map(n=><button key={n.id} onClick={()=>read(n.id)} className={`w-full rounded-3xl border p-5 text-left shadow-sm transition hover:shadow-soft ${n.read?"bg-white":"border-indigo-200 bg-indigo-50/60"}`}><div className="flex gap-4"><div className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${n.read?"bg-slate-100 text-slate-500":"bg-indigo-600 text-white"}`}><Bell size={19}/></div><div className="flex-1"><div className="flex justify-between gap-3"><h2 className="font-black">{n.title}</h2>{!n.read&&<span className="h-2.5 w-2.5 rounded-full bg-red-500"/>}</div><p className="mt-1 text-sm text-slate-500">{n.text}</p><p className="mt-2 text-xs text-slate-400">{n.time}</p></div></div></button>)}</div></div>}
function CalendarPage({data}){const days=Array.from({length:30},(_,i)=>i+1);return <div className="space-y-5"><div><p className="text-sm font-semibold text-indigo-600">Schedule</p><h1 className="text-3xl font-black">Calendar</h1></div><div className="rounded-3xl border bg-white p-5 shadow-soft"><div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-black">September 2026</h2><Badge tone="blue">{data.tasks.length} active tasks</Badge></div><div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400">{["Min","Sen","Sel","Rab","Kam","Jum","Sab"].map(x=><div key={x} className="p-2">{x}</div>)}{days.map(d=><div key={d} className="min-h-20 rounded-xl border border-slate-100 p-2 text-left"><span className="text-xs font-bold">{d}</span>{data.tasks.filter(t=>Number(t.due.slice(-2))===d).slice(0,2).map(t=><div key={t.id} className="mt-1 truncate rounded bg-indigo-50 px-1 py-1 text-[9px] font-semibold text-indigo-700">{t.title}</div>)}</div>)}</div></div></div>}
function Generic({title,desc,icon:Icon}){return <div className="mx-auto max-w-4xl rounded-3xl border bg-white p-10 text-center shadow-soft"><div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-indigo-50 text-indigo-600"><Icon size={28}/></div><h1 className="mt-5 text-3xl font-black">{title}</h1><p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">{desc}</p><div className="mt-8 grid gap-3 text-left sm:grid-cols-3"><div className="rounded-2xl bg-slate-50 p-4"><b>Approval</b><p className="mt-1 text-xs text-slate-400">Workflow persetujuan siap dikembangkan.</p></div><div className="rounded-2xl bg-slate-50 p-4"><b>Checklist</b><p className="mt-1 text-xs text-slate-400">Subtask dan checklist terintegrasi.</p></div><div className="rounded-2xl bg-slate-50 p-4"><b>Attachment</b><p className="mt-1 text-xs text-slate-400">Dokumen dapat dicatat pada task.</p></div></div></div>}
function ActivityPage({data}){return <div className="mx-auto max-w-4xl space-y-5"><div><p className="text-sm font-semibold text-indigo-600">History</p><h1 className="text-3xl font-black">Activity Log</h1></div><div className="rounded-3xl border bg-white p-5 shadow-soft">{data.activities.map((a,i)=><div key={i} className="flex gap-4 border-b py-4 last:border-0"><div className="mt-1 h-3 w-3 rounded-full bg-indigo-500"/><div><p className="text-sm font-semibold">{a}</p><p className="mt-1 text-xs text-slate-400">{i+1} jam lalu</p></div></div>)}</div></div>}
function SearchPage({data}){const [q,setQ]=useState("");const results=data.tasks.filter(t=>t.title.toLowerCase().includes(q.toLowerCase())||t.project.toLowerCase().includes(q.toLowerCase())||t.assignee.toLowerCase().includes(q.toLowerCase()));return <div className="mx-auto max-w-4xl space-y-5"><div><p className="text-sm font-semibold text-indigo-600">Global Search</p><h1 className="text-3xl font-black">Search</h1></div><div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/><input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Cari task, project, anggota..." className="w-full rounded-2xl border bg-white py-4 pl-12 pr-4 shadow-soft outline-none focus:border-indigo-400"/></div><div className="space-y-2">{results.map(t=><div key={t.id} className="rounded-2xl border bg-white p-4 shadow-sm"><div className="flex items-center justify-between gap-3"><div><b>{t.title}</b><p className="text-xs text-slate-400">{t.project} · {t.assignee}</p></div><Status value={t.status}/></div></div>)}</div></div>}
function SettingsPage({data,setData}){const [form,setForm]=useState(data.settings);function save(){setData(d=>({...d,settings:form}));alert("Pengaturan TaskSync tersimpan.");}return <div className="mx-auto max-w-3xl space-y-5"><div><p className="text-sm font-semibold text-indigo-600">Workspace</p><h1 className="text-3xl font-black">Settings</h1><p className="text-sm text-slate-500">Pengaturan tersimpan di localStorage.</p></div><div className="space-y-5 rounded-3xl border bg-white p-6 shadow-soft"><div className="grid gap-4 sm:grid-cols-2"><Field label="Nama perusahaan" name="company" value={form.company} placeholder="TaskSync" /><Field label="Email" name="email" value={form.email} placeholder="hello@tasksync.app"/></div><div><label className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"><div><b className="text-sm">Notifikasi</b><p className="text-xs text-slate-400">Tampilkan notifikasi task dan deadline.</p></div><input type="checkbox" checked={form.notifications} onChange={e=>setForm({...form,notifications:e.target.checked})} className="h-5 w-5"/></label></div><div className="flex justify-end"><Button onClick={save}><Check size={17}/> Simpan perubahan</Button></div></div><div className="rounded-3xl border bg-white p-6 shadow-soft"><h2 className="font-black">Data lokal</h2><p className="mt-1 text-sm text-slate-500">Semua task, project, tim, dan notifikasi disimpan di browser ini.</p><button onClick={()=>{if(confirm("Reset semua data demo?")){localStorage.removeItem(KEY);location.reload()}}} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600"><RotateCcw size={17}/> Reset data demo</button></div></div>}

function App(){
  const [data,setData]=useData();
  return <Layout data={data} setData={setData}><Routes>
    <Route path="/" element={<Dashboard data={data}/>}/>
    <Route path="/mytasks" element={<Tasks data={data} setData={setData} myOnly/>}/>
    <Route path="/todo" element={<Todo data={data} setData={setData}/>}/>
    <Route path="/tasks" element={<Tasks data={data} setData={setData}/>}/>
    <Route path="/projects" element={<Projects data={data}/>}/>
    <Route path="/kanban" element={<Kanban data={data} setData={setData}/>}/>
    <Route path="/calendar" element={<CalendarPage data={data}/>}/>
    <Route path="/team" element={<Team data={data} setData={setData}/>}/>
    <Route path="/milestones" element={<Generic title="Milestones" desc="Kelola target dan milestone proyek tanpa modul Reports & Analytics." icon={Target}/>}/>
    <Route path="/approvals" element={<Generic title="Approvals" desc="Pantau task yang membutuhkan persetujuan." icon={ShieldCheck}/>}/>
    <Route path="/notifications" element={<Notifications data={data} setData={setData}/>}/>
    <Route path="/activity" element={<ActivityPage data={data}/>}/>
    <Route path="/search" element={<SearchPage data={data}/>}/>
    <Route path="/settings" element={<SettingsPage data={data} setData={setData}/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></Layout>
}
export default App;
