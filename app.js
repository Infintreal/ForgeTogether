const seedProjects = [
 {id:"p1",title:"FloodSense: Community Flood Monitoring",discipline:"Civil",description:"Design an affordable flood-level monitoring network for vulnerable neighbourhoods, combining local infrastructure knowledge with connected sensors and a simple alert dashboard.",skills:["IoT sensors","Python","Hydrology","Web dashboard"],status:"Looking for team",owner:"ForgeTogether team",audience:"Student"},
 {id:"p2",title:"Campus Energy Intelligence",discipline:"Electrical",description:"Build a system that measures energy use across campus spaces and turns the data into practical recommendations for reducing consumption.",skills:["Energy systems","Data analysis","Embedded systems","UI/UX"],status:"Research",owner:"ForgeTogether team",audience:"Student"},
 {id:"p3",title:"Assistive Grip — Modular Design",discipline:"Mechanical",description:"Explore a low-cost, adjustable assistive grip. The project needs input on mechanisms, materials, ergonomic testing and accessible product design.",skills:["CAD","Prototyping","Materials","Product design"],status:"Looking for team",owner:"ForgeTogether team",audience:"Professional"},
 {id:"p4",title:"AI-Assisted Concrete Inspection",discipline:"Computer Science",description:"Investigate a computer-vision workflow to identify visible surface defects in concrete structures and organise inspection findings.",skills:["Computer vision","Python","Civil engineering","Machine learning"],status:"In progress",owner:"ForgeTogether team",audience:"Researcher"},
 {id:"p5",title:"Plastic Waste to Useful Materials",discipline:"Chemical",description:"Study practical routes for sorting and processing selected plastic waste streams into reusable material, with attention to safety and lifecycle impact.",skills:["Material science","Process design","Sustainability","Testing"],status:"Research",owner:"ForgeTogether team",audience:"Student"},
 {id:"p6",title:"Smart Greenhouse Microclimate",discipline:"Environmental",description:"Prototype a small-scale monitoring and control setup for temperature, humidity, soil moisture and water use in a greenhouse.",skills:["Sensors","Control systems","Agriculture","Electronics"],status:"Looking for team",owner:"ForgeTogether team",audience:"Professional"}
];
const STORAGE_KEY = "forgetogether_projects_v1";
let projects = loadProjects();
let activeProject = null;
const grid = document.getElementById("project-grid");
const projectDialog = document.getElementById("project-dialog");
const detailDialog = document.getElementById("detail-dialog");
const toast = document.getElementById("toast");

function loadProjects(){try{const saved=localStorage.getItem(STORAGE_KEY);return saved?JSON.parse(saved):seedProjects}catch{return seedProjects}}
function saveProjects(){localStorage.setItem(STORAGE_KEY,JSON.stringify(projects))}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600)}
function renderProjects(){
 const term=document.getElementById("search").value.trim().toLowerCase();
 const discipline=document.getElementById("discipline-filter").value;
 const status=document.getElementById("status-filter").value;
 const filtered=projects.filter(p=>(!discipline||p.discipline===discipline)&&(!status||p.status===status)&&(!term||[p.title,p.description,p.discipline,p.owner,...p.skills].join(" ").toLowerCase().includes(term)));
 document.getElementById("result-count").textContent=`${filtered.length} ${filtered.length===1?"project":"projects"} to explore`;
 grid.innerHTML=filtered.map(p=>`<article class="project-card">
   <div class="card-top"><span class="tag">${escapeHTML(p.discipline)}</span><span class="status">${escapeHTML(p.status)}</span></div>
   <h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p>
   <div class="skill-list">${p.skills.slice(0,4).map(s=>`<span class="skill">${escapeHTML(s)}</span>`).join("")}</div>
   <div class="card-bottom"><span>Posted by ${escapeHTML(p.owner)}</span><button data-open="${escapeHTML(p.id)}">View project ↗</button></div>
 </article>`).join("");
 document.getElementById("empty-state").classList.toggle("hidden",filtered.length!==0);
 grid.classList.toggle("hidden",filtered.length===0);
 grid.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openDetails(b.dataset.open)));
}
function openCreate(){projectDialog.showModal()}
function openDetails(id){
 activeProject=projects.find(p=>p.id===id);if(!activeProject)return;
 const p=activeProject;
 document.getElementById("detail-content").innerHTML=`<div class="dialog-head"><span class="tag">${escapeHTML(p.discipline)}</span><button class="close-button" id="close-detail" aria-label="Close">×</button></div>
 <h2>${escapeHTML(p.title)}</h2><p>${escapeHTML(p.description)}</p>
 <div class="detail-meta"><span>${escapeHTML(p.status)}</span><span>${escapeHTML(p.audience||"Open")}</span><span>Posted by ${escapeHTML(p.owner)}</span></div>
 <h3 style="font:600 14px 'Space Grotesk'">Skills and perspectives needed</h3><div class="skill-list">${p.skills.map(s=>`<span class="skill">${escapeHTML(s)}</span>`).join("")}</div>
 <div class="detail-actions"><button class="button button-dark" id="interest-button">I'm interested ↗</button>${p.contact?`<a class="button button-outline" href="${escapeHTML(p.contact)}" target="_blank" rel="noopener noreferrer">Contact project lead</a>`:""}</div>
 <p style="font-size:10px;margin-top:15px">Demo mode: the interest action records a local confirmation only. A live platform needs user accounts and server-side messaging.</p>`;
 detailDialog.showModal();
 document.getElementById("close-detail").addEventListener("click",()=>detailDialog.close());
 document.getElementById("interest-button").addEventListener("click",()=>showToast("Interest noted in this demo. Connect a backend for real join requests."));
}
["search","discipline-filter","status-filter"].forEach(id=>document.getElementById(id).addEventListener(id==="search"?"input":"change",renderProjects));
document.getElementById("clear-filters").addEventListener("click",()=>{document.getElementById("search").value="";document.getElementById("discipline-filter").value="";document.getElementById("status-filter").value="";renderProjects()});
["open-create-top","open-create-hero","open-create-main","open-create-bottom","empty-create"].forEach(id=>document.getElementById(id).addEventListener("click",openCreate));
document.getElementById("close-dialog").addEventListener("click",()=>projectDialog.close());
document.getElementById("project-form").addEventListener("submit",event=>{
 event.preventDefault();
 const form=new FormData(event.currentTarget);
 const project={id:`p_${Date.now()}`,title:form.get("title").trim(),owner:form.get("owner").trim(),audience:form.get("audience"),description:form.get("description").trim(),discipline:form.get("discipline"),status:form.get("status"),skills:form.get("skills").split(",").map(s=>s.trim()).filter(Boolean),contact:form.get("contact").trim()};
 if(!project.title||!project.owner||!project.description||!project.discipline||!project.skills.length){showToast("Please complete all required fields.");return}
 projects.unshift(project);saveProjects();renderProjects();event.currentTarget.reset();projectDialog.close();showToast("Project published in this browser.");
});
renderProjects();
