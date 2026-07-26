export const BANKS=['State Bank of India (SBI)','HDFC Bank','ICICI Bank','Axis Bank','Punjab National Bank (PNB)','Bank of Baroda','Union Bank of India','Canara Bank','Bank of India','Indian Bank','Kotak Mahindra Bank','IDFC FIRST Bank','IndusInd Bank','Yes Bank','Federal Bank','AU Small Finance Bank','UCO Bank','Central Bank of India','Indian Overseas Bank','Other Bank'];
export const MOBILE_OPERATORS=['Jio','Airtel','Vi (Vodafone Idea)','BSNL','MTNL','Other'];
export const DTH_OPERATORS=['Tata Play','Airtel Digital TV','Dish TV','d2h','Sun Direct'];
export const BILLERS={electricity:['UPPCL','BSES Rajdhani','BSES Yamuna','Tata Power Delhi','Other'],gas:['Indraprastha Gas','Mahanagar Gas','Adani Total Gas','Other'],water:['Delhi Jal Board','Municipal Water Board','Other'],broadband:['JioFiber','Airtel Xstream Fiber','BSNL Bharat Fiber','ACT Fibernet','Other'],fastag:['ICICI FASTag','HDFC FASTag','SBI FASTag','Axis FASTag','Paytm FASTag','Other']};
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const money=n=>'₹'+Number(n||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
export const dateText=t=>t?.toDate?t.toDate().toLocaleString('en-IN'):'';
export function optionList(items,placeholder='Select'){return `<option value="">${placeholder}</option>`+items.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('')}
export function statusLabel(s){return ({pending:'Processing',processing:'Processing',completed:'Completed',approved:'Approved',rejected:'Rejected',success:'Success',failed:'Failed',frozen:'Frozen'}[s]||s||'Unknown')}
export function setMsg(el,text,ok=true){el.textContent=text;el.className='msg show '+(ok?'ok':'err')}
export async function sha256(value){const bytes=new TextEncoder().encode(value);const hash=await crypto.subtle.digest('SHA-256',bytes);return [...new Uint8Array(hash)].map(b=>b.toString(16).padStart(2,'0')).join('')}
