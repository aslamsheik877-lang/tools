"use strict";
const $=(id)=>document.getElementById(id);
const I18N={ar:{tagline:"فاتورة احترافية في دقيقة",invoice:"فاتورة",quote:"عرض سعر",yourBusiness:"بيانات نشاطك",bizName:"اسم النشاط",vatNo:"الرقم الضريبي (15 رقم)",phone:"رقم الجوال / واتساب",city:"المدينة",customer:"العميل",custName:"اسم العميل",custPhone:"جوال العميل (للواتساب)",docNo:"رقم المستند",date:"التاريخ",items:"البنود",addItem:"+ إضافة بند",vat15:"ضريبة القيمة المضافة 15٪",discount:"خصم ٪",notes:"ملاحظات / شروط الدفع",downloadPdf:"⬇ تحميل PDF",shareWa:"مشاركة واتساب",saveDoc:"حفظ ومتابعة الدفع",fine:"بياناتك تبقى في متصفحك. هذه الأداة ليست نظام فوترة معتمدًا للمرحلة الثانية (فاتورة) لدى زاتكا.",history:"فواتيري المحفوظة",billedTo:"إلى:",item:"البند",qty:"الكمية",price:"السعر",amount:"المبلغ",subtotal:"المجموع قبل الضريبة",discountAmt:"الخصم",vatAmt:"ضريبة 15٪",total:"الإجمالي (ر.س)",taxInvoice:"فاتورة ضريبية",quoteTitle:"عرض سعر",paid:"مدفوعة ✓",unpaid:"غير مدفوعة",remind:"تذكير واتساب",emptyHist:"لا توجد فواتير محفوظة بعد.",plainInvoice:"فاتورة",vatWarn:"تنبيه: الرقم الضريبي يجب أن يكون 15 رقمًا",saved:"تم الحفظ ✓",notesPh:"الدفع عند الاستلام / تحويل بنكي",itemPh:"مثال: تفاح / خدمة",moreOpts:"خيارات إضافية (اختياري)"},
en:{tagline:"Professional invoice in a minute",invoice:"Invoice",quote:"Quotation",yourBusiness:"1 · Your shop",bizName:"Shop name",vatNo:"VAT number (15 digits)",phone:"Mobile / WhatsApp",city:"City",customer:"2 · Customer",custName:"Customer name",custPhone:"Customer mobile (WhatsApp)",docNo:"Document no.",date:"Date",items:"3 · What did you sell? Item + price",addItem:"+ Another item",vat15:"VAT 15%",discount:"Discount %",notes:"Notes / payment terms",downloadPdf:"⬇ Download PDF",shareWa:"Share on WhatsApp",saveDoc:"Save & track payment",fine:"Your data stays in your browser. This tool is not a ZATCA Phase-2 (Fatoora) approved system.",history:"Saved invoices",billedTo:"To:",item:"Item",qty:"Qty",price:"Price",amount:"Amount",subtotal:"Subtotal",discountAmt:"Discount",vatAmt:"VAT 15%",total:"Total (SAR)",taxInvoice:"Tax Invoice",quoteTitle:"Quotation",paid:"Paid ✓",unpaid:"Unpaid",remind:"WhatsApp reminder",emptyHist:"No saved invoices yet.",plainInvoice:"Invoice",vatWarn:"Warning: VAT number must be 15 digits",saved:"Saved ✓",notesPh:"Pay on delivery / bank transfer",itemPh:"e.g. Apples / service",moreOpts:"More options (optional)"}};
let lang="ar",mode="invoice";
const fmt=(n)=>n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
function itemRow(name="",qty=1,price=""){const d=document.createElement("div");d.className="item";
 d.innerHTML=`<input class="i-name" placeholder="${I18N[lang].itemPh}"><span class="qtywrap"><button type="button" class="q-minus">−</button><input class="i-qty" type="number" min="0" step="any"><button type="button" class="q-plus">+</button></span><input class="i-price" type="number" min="0" step="any" placeholder="0.00"><button type="button" aria-label="remove">✕</button>`;
 const q=d.querySelector(".i-qty");d.querySelector(".q-plus").onclick=()=>{q.value=(parseFloat(q.value)||0)+1;render()};d.querySelector(".q-minus").onclick=()=>{q.value=Math.max(0,(parseFloat(q.value)||0)-1);render()};
 d.querySelector(".i-name").value=name;d.querySelector(".i-qty").value=qty;d.querySelector(".i-price").value=price;
 d.querySelector("button").onclick=()=>{d.remove();render()};d.addEventListener("input",render);$("items").appendChild(d)}
function totals(){let sub=0;const rows=[];
 document.querySelectorAll(".item").forEach(r=>{const name=r.querySelector(".i-name").value.trim();const qty=parseFloat(r.querySelector(".i-qty").value)||0;const price=parseFloat(r.querySelector(".i-price").value)||0;const amt=qty*price;sub+=amt;if(name||amt)rows.push({name,qty,price,amt})});
 const disc=sub*Math.min(100,Math.max(0,parseFloat($("discount").value)||0))/100;const taxable=sub-disc;
 const vat=$("vatToggle").checked?taxable*0.15:0;return{rows,sub,disc,vat,total:taxable+vat}}
function tlvQr(){const enc=new TextEncoder();const fields=[$("bizName").value.trim(),$("vatNo").value.trim(),
 new Date().toISOString().replace(/\.\d+Z$/,"Z"),
 totals().total.toFixed(2),totals().vat.toFixed(2)];let bytes=[];
 fields.forEach((v,i)=>{const b=enc.encode(v);bytes.push(i+1,b.length,...b)});
 return btoa(String.fromCharCode(...bytes))}
function render(){const t=I18N[lang],{rows,sub,disc,vat,total}=totals();
 $("pTitle").textContent=mode==="quote"?t.quoteTitle:($("vatToggle").checked?t.taxInvoice:t.plainInvoice);
 $("pBiz").textContent=$("bizName").value;$("pBizMeta").textContent=[$("vatNo").value&&("VAT: "+$("vatNo").value),$("bizPhone").value,$("bizCity").value].filter(Boolean).join(" · ");
 $("pDocNo").textContent=$("docNo").value;$("pDate").textContent=$("docDate").value;$("pCust").textContent=$("custName").value+($("custPhone").value?" · "+$("custPhone").value:"");
 $("pVatRow").style.display=$("vatToggle").checked?"flex":"none";
 const vatOk=/^\d{15}$/.test($("vatNo").value.trim());$("vatWarn").textContent=($("vatNo").value.trim()&&!vatOk)?t.vatWarn:"";
 $("pItems").innerHTML=rows.map(r=>`<tr><td></td><td>${r.qty}</td><td>${fmt(r.price)}</td><td>${fmt(r.amt)}</td></tr>`).join("");
 [...$("pItems").rows].forEach((tr,i)=>tr.cells[0].textContent=rows[i].name);
 $("pSub").textContent=fmt(sub);$("pDisc").textContent="-"+fmt(disc);$("pDiscRow").style.display=disc?"flex":"none";
 $("pVat").textContent=fmt(vat);$("pTotal").textContent=fmt(total);$("stickyTotal").textContent=fmt(total);$("pNotes").textContent=$("notes").value;
 const qr=$("qrBox");qr.innerHTML="";
 if(mode==="invoice"&&$("vatToggle").checked&&$("bizName").value.trim()&&/^\d{15}$/.test($("vatNo").value.trim())&&window.QRCode){new QRCode(qr,{text:tlvQr(),width:118,height:118,correctLevel:QRCode.CorrectLevel.M})}
 saveProfile()}
function saveProfile(){localStorage.setItem("aslam-invoice-profile",JSON.stringify({bizName:$("bizName").value,vatNo:$("vatNo").value,bizPhone:$("bizPhone").value,bizCity:$("bizCity").value}))}
function loadProfile(){try{const p=JSON.parse(localStorage.getItem("aslam-invoice-profile")||"{}");["bizName","vatNo","bizPhone","bizCity"].forEach(k=>{if(p[k])$(k).value=p[k]})}catch{}}
function history(){try{return JSON.parse(localStorage.getItem("aslam-invoice-history")||"[]")}catch{return[]}}
function renderHistory(){const t=I18N[lang],h=history(),box=$("history");box.innerHTML=h.length?"":`<p class="muted">${t.emptyHist}</p>`;
 h.slice().reverse().forEach((d,ri)=>{const i=h.length-1-ri;const el=document.createElement("div");el.className="hist";
  el.innerHTML=`<span><strong></strong><br><small>${fmt(d.total)} SAR · ${d.date}</small></span>`;
  el.querySelector("strong").textContent=`${d.docNo} · ${d.cust||"-"}`;
  const b=document.createElement("button");b.className=d.paid?"paid":"unpaid";b.textContent=d.paid?t.paid:t.unpaid;
  b.onclick=()=>{h[i].paid=!h[i].paid;if(ex>=0)h[ex]={...entry,paid:h[ex].paid};else h.push(entry);localStorage.setItem("aslam-invoice-history",JSON.stringify(h));renderHistory();$("saveBtn").textContent=I18N[lang].saved;setTimeout(()=>$("saveBtn").textContent=I18N[lang].saveDoc,1600)};
  el.appendChild(b);
  if(!d.paid&&d.custPhone){const r=document.createElement("button");r.textContent=t.remind;
   r.onclick=()=>window.open(`https://wa.me/${d.custPhone.replace(/\D/g,"").replace(/^0/,"966")}?text=${encodeURIComponent((lang==="ar"?"تذكير ودي بدفع الفاتورة ":"Friendly payment reminder for invoice ")+d.docNo+" — "+fmt(d.total)+" SAR")}`,"_blank");
   el.appendChild(r)}
  box.appendChild(el)})}
function setLang(l){lang=l;document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(e=>{const k=e.dataset.i18n;if(I18N[l][k])e.textContent=I18N[l][k]});
 $("langBtn").textContent=l==="ar"?"English":"العربية";$("notes").placeholder=I18N[l].notesPh;document.title=l==="ar"?"منشئ فواتير وعروض أسعار مجاني | ASLAM Tools":"Free Invoice & Quotation Generator | ASLAM Tools";document.querySelectorAll(".i-name").forEach(i=>i.placeholder=I18N[l].itemPh);render();renderHistory()}
const docNos={};function setMode(m){docNos[mode]=$("docNo").value;mode=m;$("modeInvoice").classList.toggle("active",m==="invoice");$("modeQuote").classList.toggle("active",m==="quote");
 $("docNo").value=docNos[m]||((m==="invoice"?"INV-":"QT-")+new Date().getFullYear()+"-"+String(Math.floor(1000+Math.random()*9000)));render()}
$("addItem").onclick=()=>{itemRow();render()};
$("langBtn").onclick=()=>setLang(lang==="ar"?"en":"ar");
$("modeInvoice").onclick=()=>setMode("invoice");$("modeQuote").onclick=()=>setMode("quote");
$("pdfBtn").onclick=()=>window.print();
$("waBtn").onclick=async()=>{const{total}=totals();const text=`${mode==="invoice"?I18N[lang].taxInvoice:I18N[lang].quoteTitle} ${$("docNo").value} — ${fmt(total)} SAR\n${$("bizName").value}`;
 const phone=$("custPhone").value.replace(/\D/g,"").replace(/^0/,"966");
 if(navigator.share){try{await navigator.share({title:$("docNo").value,text});return}catch{}}
 window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`,"_blank")};
$("saveBtn").onclick=()=>{const h=history();const ex=h.findIndex(d=>d.docNo===$("docNo").value);const entry={docNo:$("docNo").value,cust:$("custName").value,custPhone:$("custPhone").value,total:totals().total,date:$("docDate").value,paid:false,mode};
 if(ex>=0)h[ex]={...entry,paid:h[ex].paid};else h.push(entry);localStorage.setItem("aslam-invoice-history",JSON.stringify(h));renderHistory();$("saveBtn").textContent=I18N[lang].saved;setTimeout(()=>$("saveBtn").textContent=I18N[lang].saveDoc,1600)};
document.querySelectorAll("input").forEach(i=>i.addEventListener("input",render));
$("docDate").value=new Date().toISOString().slice(0,10);loadProfile();itemRow("",1,"");setMode("invoice");setLang("ar");
window.addEventListener("load",render);
