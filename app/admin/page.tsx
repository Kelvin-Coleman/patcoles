"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, Boxes, CalendarDays, ClipboardList, LayoutDashboard, LogOut, Menu, Package, Plus, Search, Settings, TrendingUp, Users, Wallet, X } from "lucide-react";

type Tab = "Overview"|"Orders"|"Products"|"Inventory"|"Expenses"|"Customers"|"Events"|"Reports"|"Settings";
type Row = Record<string, any>;
const tabs: [Tab, any][] = [["Overview",LayoutDashboard],["Orders",ClipboardList],["Products",Package],["Inventory",Boxes],["Expenses",Wallet],["Customers",Users],["Events",CalendarDays],["Reports",TrendingUp],["Settings",Settings]];
const money=(v:any)=>"GH₵ "+Number(v||0).toLocaleString("en-GH",{minimumFractionDigits:2,maximumFractionDigits:2});
const date=(v:any)=>v?new Date(v).toLocaleDateString("en-GH"):"—";
export default function AdminPage(){
 const [tab,setTab]=useState<Tab>("Overview"),[mobile,setMobile]=useState(false),[data,setData]=useState<any>(null),[error,setError]=useState(""),[busy,setBusy]=useState(false),[query,setQuery]=useState(""),[show,setShow]=useState(false),[description,setDescription]=useState(""),[amount,setAmount]=useState(""),[category,setCategory]=useState("ingredients"),[method,setMethod]=useState("cash");
 const load=useCallback(async()=>{setBusy(true);setError("");try{const r=await fetch("/api/admin/data",{cache:"no-store"});const j=await r.json();if(!r.ok)throw new Error(j.error||"Could not load business records.");setData(j);}catch(e:any){setError(e.message||"Could not load business records.");}finally{setBusy(false);}},[]);
 useEffect(()=>{load();},[load]);
 const orders:Row[]=data?.orders||[],products:Row[]=data?.products||[],expenses:Row[]=data?.expenses||[],inventory:Row[]=data?.inventory||[],events:Row[]=data?.events||[];
 const filtered=useMemo(()=>orders.filter(o=>[o.order_number,o.customer_name,o.customer_phone,o.status,o.payment_status].join(" ").toLowerCase().includes(query.toLowerCase())),[orders,query]);
 async function saveExpense(){if(!description.trim()||Number(amount)<=0)return;setBusy(true);try{const r=await fetch("/api/admin/expenses",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({description,amount:Number(amount),category,payment_method:method})});const j=await r.json();if(!r.ok)throw new Error(j.error||"Could not save expense.");setDescription("");setAmount("");setShow(false);await load();}catch(e:any){setError(e.message);}finally{setBusy(false);}}
 async function updateOrder(id:string,status:string){setBusy(true);try{const r=await fetch("/api/admin/orders",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,status})});const j=await r.json();if(!r.ok)throw new Error(j.error||"Could not update order.");await load();}catch(e:any){setError(e.message);}finally{setBusy(false);}}
 const heading=(title:string,desc:string,action?:any)=><div className="pc-heading"><div><small>BUSINESS MANAGEMENT</small><h1>{title}</h1><p>{desc}</p></div>{action}</div>;
 const btn=(label:string,fn:()=>void)=><button className="pc-primary" onClick={fn}><Plus size={15}/>{label}</button>;
 return <main className="pc-admin">
 <aside className={mobile?"pc-sidebar show":"pc-sidebar"}><div className="pc-brand"><i>PC</i><span><b>PAT COLE'S</b><small>BUSINESS DESK</small></span><button className="pc-close" onClick={()=>setMobile(false)}><X/></button></div><small className="pc-workspace">WORKSPACE</small>{tabs.map(([name,Icon])=><button key={name} onClick={()=>{setTab(name);setMobile(false)}} className={tab===name?"pc-nav active":"pc-nav"}><Icon size={17}/>{name}{name==="Orders"&&orders.length>0&&<em>{orders.filter(o=>!["completed","cancelled"].includes(o.status)).length}</em>}</button>)}<div className="pc-profile"><i>PC</i><span><b>Pat Cole's</b><small>Owner workspace</small></span><LogOut size={15}/></div></aside>
 {mobile&&<button className="pc-scrim" onClick={()=>setMobile(false)} aria-label="Close menu"/>}
 <section className="pc-main"><header className="pc-top"><button className="pc-menu" onClick={()=>setMobile(true)}><Menu/></button><div><small>BUSINESS DESK</small><b>{tab}</b></div><span className="pc-preview">LIVE RECORDS</span><span className="pc-location">Sebrefo · Ghana</span></header>
 <div className="pc-content">{error&&<div className="pc-alert"><Activity size={17}/><span>{error}</span><button onClick={()=>setError("")}>Dismiss</button></div>}{busy&&<p className="pc-hint">Updating business records…</p>}
 {tab==="Overview"&&<><div className="pc-welcome"><div><small>YOUR BUSINESS AT A GLANCE</small><h1>Good day, Pat Cole's.</h1><p>Your business records, orders and stock in one place.</p></div>{btn("View orders",()=>setTab("Orders"))}</div><div className="pc-metrics">{[["Sales today",money(data?.totals?.sales_today),"Paid orders only"],["Orders to fulfil",String(data?.totals?.open_orders??"—"),"Not completed or cancelled"],["Expenses this month",money(expenses.filter(e=>new Date(e.expense_date).getMonth()===new Date().getMonth()).reduce((s,e)=>s+Number(e.amount),0)),"Recorded expenses"],["Stock to review",String(data?.totals?.low_stock??"—"),"At or below reorder level"]].map(x=><article><small>{x[0]}</small><strong>{x[1]}</strong><span>{x[2]}</span></article>)}</div><div className="pc-panels"><section className="pc-card"><h2>Recent orders</h2><p>Latest customer requests.</p><OrderList rows={orders.slice(0,5)} onStatus={updateOrder}/><button className="pc-link" onClick={()=>setTab("Orders")}>All orders →</button></section><section className="pc-card"><h2>Quick actions</h2><p>Common things to manage.</p>{[["Record an expense","Expenses",Wallet],["Update products","Products",Package],["Check inventory","Inventory",Boxes],["Plan an event","Events",CalendarDays]].map(([label,dest,I]:any)=><button className="pc-quick" onClick={()=>setTab(dest)}><I size={17}/><span>{label}</span> ↗</button>)}</section></div></>}
 {tab==="Orders"&&<>{heading("Orders","Real customer orders stored in your business database.")}<div className="pc-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search order, customer or phone"/></div><div className="pc-card"><OrderList rows={filtered} onStatus={updateOrder}/></div></>}
 {tab==="Products"&&<>{heading("Products & menu","Menu items currently saved in the database.")}<div className="pc-products">{products.map(p=><article key={p.id}><i>{p.category==="drink"?"◉":"✳"}</i><span><b>{p.name}</b><small>{p.category==="drink"?"Traditional drink":"Snack & bite"}</small></span><em>{p.price==null?"Price not set":money(p.price)}</em></article>)}</div><p className="pc-hint">Prices and package sizes can be entered after the owner confirms them.</p></>}
 {tab==="Expenses"&&(
  <>
   {heading("Expenses","Record and review real business costs.",btn(show?"Close":"Record expense",()=>setShow(!show)))}
   {show&&(
    <div className="pc-card pc-form">
     <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="What was the expense for?"/>
     <input type="number" min="0.01" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount in GH₵"/>
     <select value={category} onChange={e=>setCategory(e.target.value)}>
      {["ingredients","packaging","transport","utilities","labour","equipment","other"].map(x=><option key={x} value={x}>{x}</option>)}
     </select>
     <select value={method} onChange={e=>setMethod(e.target.value)}>
      <option value="cash">Cash</option><option value="mobile_money">Mobile Money</option><option value="other">Other</option>
     </select>
     <button className="pc-primary" disabled={busy} onClick={saveExpense}>Save expense</button>
    </div>
   )}
   <div className="pc-card">
    {expenses.length > 0 ? (
     expenses.map(e=>(
      <div className="pc-expense" key={e.id}>
       <b>{e.description}</b> · {money(e.amount)}
       <small>{date(e.expense_date)} · {e.category}</small>
      </div>
     ))
    ) : (
     <Empty icon={Wallet} title="No expenses recorded" text="Record an expense when the business spends money. It will be saved for reporting."/>
    )}
   </div>
  </>
 )}

 {tab==="Inventory"&&<>{heading("Inventory","Current stock balances and reorder levels.")}{inventory.length?<div className="pc-products">{inventory.map(i=><article key={i.id}><i>▦</i><span><b>{i.name}</b><small>Reorder at {i.reorder_level} {i.unit}</small></span><em>{i.quantity_on_hand} {i.unit}</em></article>)}</div>:<Empty icon={Boxes} title="No inventory items yet" text="Add ingredient, bottle, gallon and packaging records once the owner confirms the units and starting quantities."/>}</>}
 {tab==="Customers"&&(
  <>
   {heading("Customer book","Contacts captured from saved orders.")}
   <div className="pc-card">
    {orders.some(o=>o.customer_phone||o.customer_name) ? (
     Array.from(new Map(
      orders.filter(o=>o.customer_phone||o.customer_name)
       .map(o=>[o.customer_phone||o.customer_name,o])
     ).values()).map((customer:any)=>(
      <div className="pc-expense" key={customer.customer_phone||customer.customer_name}>
       <b>{customer.customer_name||"Customer"}</b>
       <small>{customer.customer_phone||"No phone"} · Order #{customer.order_number}</small>
      </div>
     ))
    ) : (
     <Empty icon={Users} title="No customer records yet" text="Customer details will appear here as website orders are recorded." />
    )}
   </div>
  </>
 )}

 {tab==="Events"&&<>{heading("Catering & events","Event enquiries and bookings saved in the database.")}{events.length?<div className="pc-card">{events.map(e=><div className="pc-expense"><b>{e.occasion}</b><small>{e.contact_name||"Contact pending"} · {e.contact_phone||"No phone"} · {date(e.event_date)} · {e.status}</small></div>)}</div>:<Empty icon={CalendarDays} title="No event enquiries yet" text="Catering enquiries will appear here when customers submit them."/>}</>}
 {tab==="Reports"&&<>{heading("Reports","A simple view of recorded money movement.")}<div className="pc-metrics three">{[["Paid sales",money(orders.filter(o=>o.payment_status==="paid").reduce((s,o)=>s+Number(o.total_amount),0))],["Recorded expenses",money(expenses.reduce((s,e)=>s+Number(e.amount),0))],["Outstanding order balances",money(orders.reduce((s,o)=>s+Math.max(0,Number(o.total_amount)-Number(o.amount_paid)),0))]].map(x=><article><small>{x[0]}</small><strong>{x[1]}</strong><span>Based on saved records</span></article>)}</div><p className="pc-hint">Sales shown here count paid order amounts only; pending and unpaid orders are not treated as received money.</p></>}
 {tab==="Settings"&&<>{heading("Business settings","Business information used across the storefront.")}<div className="pc-card pc-settings">{[["Business name","Pat Cole's Local Bar & Snacks"],["Location","Sebrefo on the Afienya Road"],["Phone numbers","055 513 2497 · 020 313 2591"],["Payments accepted","Cash · Mobile Money"],["Prices and package sizes","Awaiting owner confirmation"]].map(x=><div><b>{x[0]}</b><span>{x[1]}</span></div>)}</div></>}
 <footer className="pc-footer">PAT COLE'S BUSINESS DESK <span>Private business records.</span></footer></div></section></main>
}
function OrderList({rows,onStatus}:{rows:Row[];onStatus:(id:string,status:string)=>void}){return <div>{rows.length===0?<p className="pc-empty">No saved orders yet.</p>:rows.map(o=><div className="pc-order" key={o.id}><div><b>#{o.order_number}</b><small>{date(o.ordered_at)}</small></div><div><b>{o.customer_name||"Customer"}</b><small>{o.customer_phone||"Phone not provided"}</small></div><select value={o.status} onChange={e=>onStatus(o.id,e.target.value)}>{["pending","confirmed","preparing","ready","completed","cancelled"].map(s=><option value={s}>{s[0].toUpperCase()+s.slice(1)}</option>)}</select><em className={"pc-status "+o.status}>{o.payment_status}</em></div>)}</div>}
function Empty({icon:Icon,title,text}:{icon:any;title:string;text:string}){return <div className="pc-empty-panel"><Icon size={30}/><h2>{title}</h2><p>{text}</p></div>}
