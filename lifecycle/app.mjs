import {versions,gates,installGates,workflowStages,actions,initial,transition} from "./model.mjs";
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const by=id=>document.getElementById(id);
let state=initial(), selected=0;
const sessions={upgrade:state,install:initial("install")};

function render(){
  const stages=workflowStages(state.mode), installing=state.mode==="install";
  by("upgrade-mode").setAttribute("aria-pressed",String(!installing));by("install-mode").setAttribute("aria-pressed",String(installing));
  by("install-context").hidden=!installing;by("target-path").textContent=installing?"Candidate initial install":"Three proposed hops";
  by("matrix-heading").textContent=installing?"Candidate installation versions":"Version matrix";
  const table=by("versions");table.replaceChildren();versions.forEach(row=>{const tr=el("tr");row.map((v,i)=>installing&&i===1?"New target":installing&&i===3&&row[0]==="Big Bang"?"Exact initial-install pin":v).forEach(v=>tr.append(el("td",v)));table.append(tr);});
  const gateList=by("gates");gateList.replaceChildren();(installing?installGates:gates).forEach(g=>{const li=el("li",g);li.append(el("span","UNKNOWN"));gateList.append(li);});
  by("progress").textContent=`${state.stage}/${stages.length} SIMULATED STAGES`;
  const list=by("stages");list.replaceChildren();
  stages.forEach(([id,title],i)=>{
    const b=el("button",undefined,"stage");b.type="button";b.setAttribute("aria-pressed",String(i===selected));
    b.append(el("small",id),el("strong",title),el("small",i<state.stage?"Demo accepted":i===state.stage?"Demo current":"Queued"));
    b.onclick=()=>{selected=i;render();list.children[i]?.focus();};list.append(b);
  });
  const [id,title,detail]=stages[selected];
  by("stage-detail").replaceChildren(el("strong",`${id} / ${title}`),el("p",detail));
  const controls=by("actions");controls.replaceChildren();
  actions.forEach(([action,label,role],i)=>{
    const b=el("button",label);b.type="button";b.append(el("span",role));
    b.disabled=state.stage===stages.length||state.step!==i||selected!==state.stage;
    b.onclick=()=>{state=transition(state,action);sessions[state.mode]=state;selected=Math.min(state.stage,stages.length-1);render();controls.querySelector("button:not(:disabled)")?.focus();};
    controls.append(b);
  });
  const audit=by("audit");audit.replaceChildren();
  if(!state.history.length)audit.append(el("li","No simulated events yet."));
  else state.history.slice().reverse().forEach(item=>audit.append(el("li",item)));
}
by("reset").onclick=()=>{state=initial(state.mode);sessions[state.mode]=state;selected=0;render();};
function switchMode(mode){state=sessions[mode];selected=Math.min(state.stage,workflowStages(mode).length-1);render();}
by("upgrade-mode").onclick=()=>switchMode("upgrade");by("install-mode").onclick=()=>switchMode("install");
function targetSummary(){by("target-summary").textContent=`Planning selection: ${by("target-name").value || "(unnamed)"} · ${by("environment").value} · ${by("provider").value} · ${by("profile").value}. Not validated or provisioned.`;}
for(const id of ["target-name","environment","provider","profile"])by(id).addEventListener("input",targetSummary);
targetSummary();
render();
