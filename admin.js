import { auth, db } from "../firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc, collection, getDocs, query, where, orderBy, limit, updateDoc, addDoc, serverTimestamp, increment, runTransaction, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const page = document.body.dataset.page || "dashboard";
const sidebar = document.getElementById("sidebar");
document.getElementById("menuBtn")?.addEventListener("click",()=>sidebar?.classList.toggle("open"));
document.querySelector(`[data-nav="${page}"]`)?.classList.add("active");
document.getElementById("logoutBtn")?.addEventListener("click", async()=>{await signOut(auth); location.href="index.html";});

function money(v){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(v||0));}
function dateText(v){try{const d=v?.toDate?v.toDate():new Date(v);return d.toLocaleString("en-IN");}catch{return "—"}}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"}[c]));}
function setText(id,val){const el=document.getElementById(id);if(el)el.textContent=val;}
function show(id,msg){const el=document.getElementById(id);if(el){el.textContent=msg;el.classList.remove("hidden")}}

async function requireAdmin(user){
 const direct = await getDoc(doc(db,"users",user.uid));
 if(!direct.exists()){
   document.body.innerHTML=`<div style="min-height:100vh;display:grid;place-items:center;font-family:Poppins;background:#f4f7f6"><div style="max-width:620px;background:white;padding:32px;border-radius:20px;border:1px solid #e1e9e5;text-align:center"><img src="eua-logo.png" style="width:86px;border-radius:50%"><h2>User document missing</h2><p style="color:#6b7773">Create this exact Firestore document:</p><p><code style="word-break:break-all">users/${user.uid}</code></p><p>Then add <code>isAdmin = true</code> (Boolean) or <code>role = admin</code> (String).</p><a href="index.html" style="display:inline-block;padding:11px 16px;border-radius:10px;background:#0d3b2e;color:#fff;text-decoration:none">Back to Admin Login</a></div></div>`;
   return null;
 }
 const data=direct.data();
 const allowed=data.isAdmin===true || String(data.role||"").toLowerCase()==="admin";
 if(!allowed){
   document.body.innerHTML=`<div style="min-height:100vh;display:grid;place-items:center;font-family:Poppins;background:#f4f7f6"><div style="max-width:620px;background:white;padding:32px;border-radius:20px;border:1px solid #e1e9e5;text-align:center"><img src="eua-logo.png" style="width:86px;border-radius:50%"><h2>Admin access required</h2><p style="color:#6b7773">The exact UID document exists, but it is not marked as admin.</p><p><strong>Firebase UID:</strong><br><code style="word-break:break-all">${user.uid}</code></p><p>Add <code>isAdmin = true</code> (Boolean) or <code>role = admin</code> (String) to this exact document.</p><a href="index.html" style="display:inline-block;padding:11px 16px;border-radius:10px;background:#0d3b2e;color:#fff;text-decoration:none">Back to Admin Login</a></div></div>`;
   return null;
 }
 setText("adminName",data.fullName||user.email||"Admin");
 return data;
}

async function loadUsers(){
 const snap=await getDocs(query(collection(db,"users"),limit(200)));
 const rows=[]; snap.forEach(d=>rows.push({id:d.id,...d.data()}));
 window.__adminUsers=rows;
 setText("totalUsers",rows.length);
 setText("pendingKyc",rows.filter(x=>(x.kycStatus||"pending")==="pending").length);
 setText("blockedUsers",rows.filter(x=>x.status==="blocked").length);
 setText("walletTotal",money(rows.reduce((a,x)=>a+Number(x.walletBalance||0),0)));
 renderUsers(rows);
 bindUserFilters();
 return rows;
}

function renderUsers(rows){
 const tbody=document.getElementById("usersBody"); if(!tbody)return;
 tbody.innerHTML=rows.map(x=>`<tr><td>${esc(x.fullName||"—")}</td><td>${esc(x.email||"—")}</td><td>${esc(x.payId||x.uid||x.id)}</td><td>${money(x.walletBalance)}</td><td><span class="status ${(x.kycStatus||"pending")}">${esc(x.kycStatus||"pending")}</span></td><td><span class="status ${x.status==="blocked"?"blocked":""}">${esc(x.status||"active")}</span></td><td><button class="btn light user-view" data-id="${x.id}">View</button> <button class="btn light user-toggle" data-id="${x.id}" data-status="${x.status||"active"}">${x.status==="blocked"?"Unblock":"Block"}</button></td></tr>`).join("")||`<tr><td colspan="7" class="empty">No users found.</td></tr>`;
 document.querySelectorAll(".user-toggle").forEach(b=>b.onclick=async()=>{const next=b.dataset.status==="blocked"?"active":"blocked";await updateDoc(doc(db,"users",b.dataset.id),{status:next,updatedAt:serverTimestamp()});await loadUsers()});
 document.querySelectorAll(".user-view").forEach(b=>b.onclick=()=>openUserModal(b.dataset.id));
}

function bindUserFilters(){
 const search=document.getElementById("userSearch"), status=document.getElementById("statusFilter"), kyc=document.getElementById("kycFilter");
 if(!search||search.dataset.bound)return; search.dataset.bound="1";
 const apply=()=>{const q=(search.value||"").toLowerCase().trim();const st=status.value;const ky=kyc.value;const rows=(window.__adminUsers||[]).filter(x=>{const hay=[x.fullName,x.email,x.payId,x.uid,x.id].join(" ").toLowerCase();return (!q||hay.includes(q))&&(st==="all"||(x.status||"active")===st)&&(ky==="all"||(x.kycStatus||"pending")===ky)});renderUsers(rows)};
 [search,status,kyc].forEach(el=>el.addEventListener(el===search?"input":"change",apply));
}

function openUserModal(id){
 const x=(window.__adminUsers||[]).find(u=>u.id===id); if(!x)return;
 window.__selectedUser=x;
 setText("modalUserName",x.fullName||"User details");setText("modalEmail",x.email||"—");setText("modalUid",x.uid||x.id);setText("modalPayId",x.payId||"—");setText("modalWallet",money(x.walletBalance));setText("modalKyc",x.kycStatus||"pending");setText("modalStatus",x.status||"active");
 document.getElementById("userModal")?.classList.remove("hidden");
}

document.getElementById("closeUserModal")?.addEventListener("click",()=>document.getElementById("userModal")?.classList.add("hidden"));
document.getElementById("userModal")?.addEventListener("click",e=>{if(e.target.id==="userModal")e.currentTarget.classList.add("hidden")});
document.getElementById("walletForm")?.addEventListener("submit",async e=>{e.preventDefault();const x=window.__selectedUser;if(!x)return;const mode=document.getElementById("walletMode").value;const amount=Number(document.getElementById("walletAmount").value);const reason=document.getElementById("walletReason").value.trim();if(!amount||amount<=0||!reason){show("walletMessage","Enter a valid amount and reason.");return}const delta=mode==="debit"?-amount:amount;if(Number(x.walletBalance||0)+delta<0){show("walletMessage","Debit would make wallet balance negative.");return}await updateDoc(doc(db,"users",x.id),{walletBalance:increment(delta),updatedAt:serverTimestamp()});await addDoc(collection(db,"adminAuditLogs"),{action:"wallet_adjustment",targetUid:x.uid||x.id,targetUserId:x.id,mode,amount,reason,adminUid:auth.currentUser.uid,createdAt:serverTimestamp()});show("walletMessage","Wallet adjusted successfully.");e.target.reset();await loadUsers();const fresh=(window.__adminUsers||[]).find(u=>u.id===x.id);if(fresh)openUserModal(fresh.id)});

async function loadTransactions(){
 let snap; try{snap=await getDocs(query(collection(db,"transactions"),orderBy("createdAt","desc"),limit(200)))}catch{snap=await getDocs(query(collection(db,"transactions"),limit(200)))}
 const rows=[]; snap.forEach(d=>rows.push({id:d.id,...d.data()}));
 setText("totalTransactions",rows.length);setText("transactionVolume",money(rows.reduce((a,x)=>a+Number(x.amount||0),0)));
 const tbody=document.getElementById("transactionsBody");
 if(tbody)tbody.innerHTML=rows.map(x=>`<tr><td>${esc(x.referenceId||x.id)}</td><td>${esc(x.senderName||x.senderPayId||x.senderUid||"—")}</td><td>${esc(x.receiverName||x.receiverPayId||x.receiverUid||"—")}</td><td>${money(x.amount)}</td><td><span class="status ${x.status==="failed"?"rejected":""}">${esc(x.status||"success")}</span></td><td>${dateText(x.createdAt)}</td></tr>`).join("")||`<tr><td colspan="6" class="empty">No transactions found in top-level transactions collection.</td></tr>`;
}

async function loadKyc(){
 const users=await loadUsers(); const pending=users.filter(x=>(x.kycStatus||"pending")==="pending");
 const tbody=document.getElementById("kycBody"); if(!tbody)return;
 tbody.innerHTML=pending.map(x=>`<tr><td>${esc(x.fullName||"—")}</td><td>${esc(x.email||"—")}</td><td>${esc(x.panNumber||"Not supplied")}</td><td>${esc(x.aadhaarLast4?"•••• "+x.aadhaarLast4:"Not supplied")}</td><td><button class="btn gold kyc-action" data-id="${x.id}" data-status="verified">Approve</button> <button class="btn danger kyc-action" data-id="${x.id}" data-status="rejected">Reject</button></td></tr>`).join("")||`<tr><td colspan="5" class="empty">No pending KYC records.</td></tr>`;
 document.querySelectorAll(".kyc-action").forEach(b=>b.onclick=async()=>{await updateDoc(doc(db,"users",b.dataset.id),{kycStatus:b.dataset.status,kycReviewedAt:serverTimestamp()});location.reload()});
}

async function sendBroadcast(){
 const title=document.getElementById("title")?.value.trim(); const message=document.getElementById("message")?.value.trim();
 if(!title||!message){show("formMessage","Title and message are required.");return}
 await addDoc(collection(db,"broadcasts"),{title,message,audience:"all",createdAt:serverTimestamp(),status:"published",createdBy:auth.currentUser.uid});
 show("formMessage","Broadcast saved successfully."); document.getElementById("broadcastForm")?.reset();
}
document.getElementById("broadcastForm")?.addEventListener("submit",e=>{e.preventDefault();sendBroadcast().catch(err=>show("formMessage",err.message))});

onAuthStateChanged(auth,async user=>{if(!user){location.href="index.html";return}const admin=await requireAdmin(user);if(!admin)return;try{if(page==="dashboard"){await loadUsers();await loadTopups();}if(page==="users")await loadUsers();if(page==="transactions")await loadTransactions();if(page==="kyc")await loadKyc();if(page==="topups")await loadTopups();}catch(err){console.error(err);show("pageMessage",err.message)}});


async function loadTopups(){
 let snap; try{snap=await getDocs(query(collection(db,"walletTopupRequests"),orderBy("createdAt","desc"),limit(300)))}catch{snap=await getDocs(query(collection(db,"walletTopupRequests"),limit(300)))}
 const rows=[];snap.forEach(d=>rows.push({id:d.id,...d.data()}));window.__topups=rows;
 const pending=rows.filter(x=>(x.status||"pending")==="pending");setText("pendingTopups",pending.length);setText("pendingTopupValue",money(pending.reduce((a,x)=>a+Number(x.amount||0),0)));setText("rejectedTopups",rows.filter(x=>x.status==="rejected").length);
 const today=new Date();today.setHours(0,0,0,0);setText("approvedToday",rows.filter(x=>x.status==="approved"&&((x.reviewedAt?.toDate?.()||new Date(x.reviewedAt||0))>=today)).length);
 renderTopups(rows);bindTopupFilters();return rows;
}
function renderTopups(rows){const tbody=document.getElementById("topupsBody");if(!tbody)return;tbody.innerHTML=rows.map(x=>`<tr><td>${esc(x.email||x.uid||"—")}</td><td>${esc(x.reference||"—")}</td><td>${esc(String(x.method||"—").replaceAll("_"," "))}</td><td>${money(x.amount)}</td><td><span class="status ${x.status||"pending"}">${esc(x.status||"pending")}</span></td><td>${dateText(x.createdAt)}</td><td><button class="btn light topup-review" data-id="${x.id}">Review</button></td></tr>`).join("")||`<tr><td colspan="7" class="empty">No requests found.</td></tr>`;document.querySelectorAll(".topup-review").forEach(b=>b.onclick=()=>openTopupModal(b.dataset.id));}
function bindTopupFilters(){const search=document.getElementById("topupSearch"),filter=document.getElementById("topupFilter");if(!search||search.dataset.bound)return;search.dataset.bound="1";const apply=()=>{const q=search.value.toLowerCase().trim(),st=filter.value;renderTopups((window.__topups||[]).filter(x=>(!q||[x.email,x.uid,x.reference,x.method].join(" ").toLowerCase().includes(q))&&(st==="all"||(x.status||"pending")===st)))};search.oninput=apply;filter.onchange=apply;apply();}
function openTopupModal(id){const x=(window.__topups||[]).find(r=>r.id===id);if(!x)return;window.__selectedTopup=x;setText("topupModalTitle",`Request ${id.slice(0,8)}`);setText("reviewUser",x.email||"—");setText("reviewUid",x.uid||"—");setText("reviewAmount",money(x.amount));setText("reviewMethod",String(x.method||"—").replaceAll("_"," "));setText("reviewReference",x.reference||"—");setText("reviewStatus",x.status||"pending");document.getElementById("reviewNote").value=x.adminNote||"";document.getElementById("approveTopup").disabled=x.status!=="pending";document.getElementById("rejectTopup").disabled=x.status!=="pending";document.getElementById("topupModal")?.classList.remove("hidden");}
document.getElementById("closeTopupModal")?.addEventListener("click",()=>document.getElementById("topupModal")?.classList.add("hidden"));
document.getElementById("topupModal")?.addEventListener("click",e=>{if(e.target.id==="topupModal")e.currentTarget.classList.add("hidden")});
async function decideTopup(decision){const x=window.__selectedTopup;if(!x||x.status!=="pending")return;const note=document.getElementById("reviewNote").value.trim();const reqRef=doc(db,"walletTopupRequests",x.id),userRef=doc(db,"users",x.uid),txRef=doc(collection(db,"users",x.uid,"transactions")),auditRef=doc(collection(db,"adminAuditLogs"));show("reviewMessage","Processing…");await runTransaction(db,async tx=>{const reqSnap=await tx.get(reqRef);if(!reqSnap.exists())throw new Error("Request no longer exists.");const req=reqSnap.data();if(req.status!=="pending")throw new Error("Request has already been reviewed.");if(decision==="approved"){const userSnap=await tx.get(userRef);if(!userSnap.exists())throw new Error("User account not found.");const old=Number(userSnap.data().walletBalance||0),amount=Number(req.amount||0);if(!Number.isFinite(amount)||amount<=0)throw new Error("Invalid request amount.");tx.update(userRef,{walletBalance:old+amount,updatedAt:serverTimestamp()});tx.set(txRef,{title:"Add money approved",amount,type:"credit",status:"success",note:note||"Approved by admin",referenceId:req.reference||x.id,source:"admin_topup_approval",createdAt:serverTimestamp()});}tx.update(reqRef,{status:decision,adminNote:note,reviewedBy:auth.currentUser.uid,reviewedAt:serverTimestamp(),updatedAt:serverTimestamp()});tx.set(auditRef,{action:decision==="approved"?"topup_approved":"topup_rejected",requestId:x.id,targetUid:x.uid,amount:Number(req.amount||0),reference:req.reference||"",note,adminUid:auth.currentUser.uid,createdAt:serverTimestamp()});});show("reviewMessage",decision==="approved"?"Approved. Wallet credited exactly once.":"Request rejected.");await loadTopups();const fresh=(window.__topups||[]).find(r=>r.id===x.id);if(fresh)openTopupModal(fresh.id);}
document.getElementById("approveTopup")?.addEventListener("click",()=>decideTopup("approved").catch(e=>show("reviewMessage",e.message)));
document.getElementById("rejectTopup")?.addEventListener("click",()=>decideTopup("rejected").catch(e=>show("reviewMessage",e.message)));
