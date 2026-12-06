import {workflows,panes,demoEnvironments,emptyPlan,normalize,revise,movePane,defaultLayout,normalizeLayout} from "./workspace-model.mjs";
const host=document.querySelector("#janus-panes"),key="janus-demo-plan-v1";
let plan=emptyPlan();try{plan=normalize(JSON.parse(localStorage.getItem(key)));}catch{}
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const button=(text,action)=>{const b=node("button",text,"secondary");b.type="button";b.onclick=action;return b;};
function save(next){plan=next;try{localStorage.setItem(key,JSON.stringify(plan));}catch{} render();}
function select(options,value,change){const e=node("select");options.forEach(v=>{const o=node("option",v);o.value=v;e.append(o);});e.value=value;e.onchange=()=>change(e.value);return e;}
function panel(id,title,subtitle){const s=node("section",undefined,"panel janus-pane");s.dataset.pane=id;const header=node("div",undefined,"pane-head");const text=node("div");text.append(node("p",subtitle,"eyebrow"),node("h2",title));const controls=node("div",undefined,"pane-controls");for(const [label,dir] of [["↑",-1],["↓",1]]){const b=button(label,()=>save(movePane(plan,id,dir)));b.setAttribute("aria-label","Move "+title+(dir<0?" earlier":" later"));controls.append(b);}header.append(text,controls);s.append(header);return s;}
function render(){
 host.replaceChildren();
 for(const id of plan.order){
 let s;
 if(id==="plan"){
 s=panel(id,"Shared lifecycle plan","01 / PLAN · revision "+plan.revision);
 const input=node("input");input.value=plan.title;input.maxLength=100;input.setAttribute("aria-label","Plan title");input.onchange=()=>save(revise(plan,{title:input.value}));
 const mode=select(workflows,plan.workflow,v=>save(revise(plan,{workflow:v})));mode.setAttribute("aria-label","Plan type");
 s.append(input,mode,node("p","Local draft only. No shared server, approval record or actual task execution.","fine"));
 plan.tasks.forEach((t,i)=>{const row=node("div",undefined,"task-row");row.append(node("strong",t.title),select(["Engineer","Implementation agent","Independent verifier"],t.owner,v=>save(revise(plan,{tasks:plan.tasks.map((x,j)=>j===i?{...x,owner:v}:x)}))),select(["Planned","Review requested","Evidence recorded (demo)"],t.state,v=>save(revise(plan,{tasks:plan.tasks.map((x,j)=>j===i?{...x,state:v}:x)}))));s.append(row);});
 const add=node("input");add.placeholder="New plan task";add.maxLength=120;const a=button("Add task",()=>{if(add.value.trim())save(revise(plan,{tasks:[...plan.tasks,{title:add.value.trim(),owner:"Engineer",state:"Planned"}]}));});s.append(add,a);
 s.append(button("Export local plan",()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({...plan,simulation:true},null,2)],{type:"application/json"}));const link=node("a");link.href=u;link.download="janus-demo-plan.json";link.click();setTimeout(()=>URL.revokeObjectURL(u),500);}));
 }else if(id==="agents"){
 s=panel(id,"Engineering team","02 / AGENT WORKBENCH");
 for(const [name,role,status] of [["Platform owner","Final release authority","Human review"],["Architect","Plan and review","Not connected"],["Implementation agent","Build/test artifacts","Not connected"],["Independent verifier","Separate evidence","Not connected"]]){const r=node("div",undefined,"team-row");r.append(node("strong",name),node("span",role),node("small",status));s.append(r);}
 s.append(node("p","Standard Agent Spec is a proposed adapter baseline. No agents invoked, credentials read, or permissions granted.","fine"));
 }else if(id==="environments"){
 s=panel(id,"Execution environments","03 / MICROVM INVENTORY · FIXTURES");
 for(const e of demoEnvironments){const r=node("div",undefined,"env-row");r.append(node("strong",e.id),node("span",e.state,"fixture"),node("small",e.provider),node("span",e.task),node("small",e.cpu+" · "+e.memory+" · "+e.age+" · "+e.cost));s.append(r);}
 s.append(node("p","Illustrative microVM records. Actual provider integration is planned in issue #4; no environment has been provisioned.","fine"));
 }else{
 s=panel(id,"Infrastructure topology","04 / PROVIDER CONTRACT");
 for(const [name,scope] of [["AWS","ALB / cloud nodes / storage"],["Local RHEL","Physical nodes / storage"],["Kubernetes + Flux","Platform lifecycle"],["Istio Gateway API","Traffic routing"],["Dedicated tenant capacity","Node or cluster planning only"]]){const r=node("div",undefined,"topology-row");r.append(node("strong",name),node("span",scope));s.append(r);}
 s.append(node("p","Reference topology, not discovered infrastructure. Scoped provider adapters require independent review.","fine"));
 }
 host.append(s);
 }
}
render();

const layoutKey="janus-demo-layout-v1";
let layout=defaultLayout;try{layout=normalizeLayout(JSON.parse(localStorage.getItem(layoutKey)));}catch{}
function applyLayout(next){
 layout=normalizeLayout(next);
 document.documentElement.style.setProperty("--janus-canvas",layout.canvas+"px");
 document.documentElement.style.setProperty("--janus-pane-min",layout.pane+"px");
 for(const [id,value] of [["canvas",layout.canvas],["pane",layout.pane]]){
  document.querySelector("#"+id+"-width").value=value;
  document.querySelector("#"+id+"-value").value=value+" px";
 }
 try{localStorage.setItem(layoutKey,JSON.stringify(layout));}catch{}
}
for(const id of ["canvas","pane"])document.querySelector("#"+id+"-width").oninput=e=>applyLayout({...layout,[id]:Number(e.target.value)});
document.querySelector("#reset-layout").onclick=()=>applyLayout(defaultLayout);
applyLayout(layout);
