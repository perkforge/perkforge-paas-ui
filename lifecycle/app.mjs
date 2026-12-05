import {versions,gates,stages,actions,initial,transition} from "./model.mjs";
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const by=id=>document.getElementById(id);
let state=initial(), selected=0;
versions.forEach(row=>{const tr=el("tr");row.forEach(v=>tr.append(el("td",v)));by("versions").append(tr);});
gates.forEach(g=>{const li=el("li",g);li.append(el("span","UNKNOWN"));by("gates").append(li);});
function render(){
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
    b.onclick=()=>{state=transition(state,action);selected=Math.min(state.stage,stages.length-1);render();controls.querySelector("button:not(:disabled)")?.focus();};
    controls.append(b);
  });
  const audit=by("audit");audit.replaceChildren();
  if(!state.history.length)audit.append(el("li","No simulated events yet."));
  else state.history.slice().reverse().forEach(item=>audit.append(el("li",item)));
}
by("reset").onclick=()=>{state=initial();selected=0;render();};
render();
