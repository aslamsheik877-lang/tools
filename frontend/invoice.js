"use strict";
const $=id=>document.getElementById(id);
const L={ar:{dir:"rtl",invoice:"🧾 فاتورة",quote:"📋 عرض سعر",shop:"١ · اسم محلك",bizName:"اسم المحل",customer:"٢ · اسم الزبون",custName:"اسم الزبون",items:"٣ · وش بعت؟ اضغط على المنتج",addItem:"+ شيء آخر",total:"الإجمالي (ر.س)",vat15:"ضريبة 15٪ (شاملة السعر)",discount:"خصم ٪",notes:"ملاحظات",pdf:"🖨 طباعة / PDF",wa:"💬 واتساب",save:"💾 حفظ",newBill:"✅ جديد",paid:"مدفوعة ✓",unpaid:"غير مدفوعة",remind:"💬 تذكير",history:"🧾 فواتيري",taxInvoice:"فاتورة ضريبية مبسطة",plainInvoice:"فاتورة",quoteTitle:"عرض سعر",subtotal:"المجموع",vatAmt:"منها ضريبة 15٪",discountAmt:"الخصم",billedTo:"إلى:",item:"البند",qty:"الكمية",price:"السعر",amount:"المبلغ",docNo:"رقم المستند",date:"التاريخ",vatNo:"الرقم الضريبي (15 رقم)",phone:"رقم الجوال / واتساب",city:"المدينة",custPhone:"جوال الزبون (للواتساب)",moreOpts:"⚙ خيارات إضافية (اختياري)",vatWarn:"⚠ الرقم الضريبي يجب أن يكون 15 رقمًا — الضريبة متوقفة",saved:"تم الحفظ ✓",itemPh:"مثال: تفاح / خدمة",notesPh:"الدفع عند الاستلام",emptyHist:"لا توجد فواتير بعد.",setup:"⚙ إعداد المنتجات",pName:"اسم المنتج",pPrice:"السعر",pPhoto:"📷 صورة",pAdd:"+ أضف منتج",undo:"↩ تراجع",deleted:"انحذف",voice:"🔊 المبلغ",backup:"⬇ نسخة احتياطية",restore:"⬆ استرجاع",open:"فتح",del:"🗑",confirmDel:"تحذف هذه الفاتورة؟",confirmDelProd:"تحذف هذا المنتج؟",fine:"بياناتك في جوالك فقط. ليست نظام فوترة معتمدًا من زاتكا (المرحلة الثانية).",editItems:"✏ تعديل البنود",paidQ:"الزبون دفع؟",done:"✅ تم",pin:"رمز قفل الإعدادات (اختياري)",cashPaid:"💵 دفع كاش",payLater:"🕐 يدفع بعدين",edit:"✏",tagline:"فاتورة في ٢٠ ثانية"},
en:{dir:"ltr",invoice:"🧾 Invoice",quote:"📋 Quotation",shop:"1 · Your shop",bizName:"Shop name",customer:"2 · Customer",custName:"Customer name",items:"3 · Tap what you sold",addItem:"+ Another item",total:"Total (SAR)",vat15:"VAT 15% (price includes VAT)",discount:"Discount %",notes:"Notes",pdf:"🖨 Print / PDF",wa:"💬 WhatsApp",save:"💾 Save",newBill:"✅ New",paid:"Paid ✓",unpaid:"Unpaid",remind:"💬 Remind",history:"🧾 My bills",taxInvoice:"Simplified Tax Invoice",plainInvoice:"Invoice",quoteTitle:"Quotation",subtotal:"Subtotal",vatAmt:"Includes VAT 15%",discountAmt:"Discount",billedTo:"To:",item:"Item",qty:"Qty",price:"Price",amount:"Amount",docNo:"Document no.",date:"Date",vatNo:"VAT number (15 digits)",phone:"Mobile / WhatsApp",city:"City",custPhone:"Customer mobile (WhatsApp)",moreOpts:"⚙ More options (optional)",vatWarn:"⚠ VAT number must be 15 digits — VAT is off",saved:"Saved ✓",itemPh:"e.g. Apples / service",notesPh:"Pay on delivery",emptyHist:"No bills yet.",setup:"⚙ Set up products",pName:"Product name",pPrice:"Price",pPhoto:"📷 Photo",pAdd:"+ Add product",undo:"↩ Undo",deleted:"Deleted",voice:"🔊 Amount",backup:"⬇ Backup",restore:"⬆ Restore",open:"Open",del:"🗑",confirmDel:"Delete this bill?",confirmDelProd:"Delete this product?",fine:"Your data stays on your phone. Not a ZATCA Phase-2 approved system.",editItems:"✏ Edit items",paidQ:"Did the customer pay?",done:"✅ DONE",pin:"Settings PIN (optional)",cashPaid:"💵 Cash paid",payLater:"🕐 Pay later",edit:"✏",tagline:"A bill in 20 seconds"},
hi:{dir:"ltr",invoice:"🧾 बिल",quote:"📋 कोटेशन",shop:"1 · दुकान का नाम",bizName:"दुकान का नाम",customer:"2 · ग्राहक",custName:"ग्राहक का नाम",items:"3 · जो बेचा, उस पर दबाओ",addItem:"+ और सामान",total:"कुल (रियाल)",vat15:"VAT 15% (कीमत में शामिल)",discount:"छूट %",notes:"नोट",pdf:"🖨 प्रिंट / PDF",wa:"💬 WhatsApp",save:"💾 सेव",newBill:"✅ नया",paid:"पैसा मिल गया ✓",unpaid:"पैसा बाकी",remind:"💬 याद दिलाओ",history:"🧾 मेरे बिल",taxInvoice:"Simplified Tax Invoice",plainInvoice:"बिल",quoteTitle:"कोटेशन",subtotal:"जोड़",vatAmt:"इसमें VAT 15%",discountAmt:"छूट",billedTo:"नाम:",item:"सामान",qty:"मात्रा",price:"दाम",amount:"रकम",docNo:"बिल नंबर",date:"तारीख",vatNo:"VAT नंबर (15 अंक)",phone:"मोबाइल / WhatsApp",city:"शहर",custPhone:"ग्राहक मोबाइल",moreOpts:"⚙ और विकल्प",vatWarn:"⚠ VAT नंबर 15 अंक का होना चाहिए",saved:"सेव हो गया ✓",itemPh:"जैसे: सेब",notesPh:"",emptyHist:"अभी कोई बिल नहीं।",setup:"⚙ सामान सेट करो",pName:"सामान का नाम",pPrice:"दाम",pPhoto:"📷 फोटो",pAdd:"+ सामान जोड़ो",undo:"↩ वापस",deleted:"हट गया",voice:"🔊 रकम सुनो",backup:"⬇ बैकअप",restore:"⬆ वापस लाओ",open:"खोलो",del:"🗑",confirmDel:"यह बिल हटाएँ?",confirmDelProd:"यह सामान हटाएँ?",fine:"डेटा आपके फोन में रहता है। ZATCA Phase-2 सिस्टम नहीं है।",editItems:"✏ सामान बदलो",paidQ:"ग्राहक ने पैसा दिया?",done:"✅ हो गया",pin:"सेटिंग PIN (वैकल्पिक)",cashPaid:"💵 कैश मिल गया",payLater:"🕐 बाद में देगा",edit:"✏",tagline:"20 सेकंड में बिल"},
ur:{dir:"rtl",invoice:"🧾 بل",quote:"📋 کوٹیشن",shop:"١ · دکان کا نام",bizName:"دکان کا نام",customer:"٢ · گاہک",custName:"گاہک کا نام",items:"٣ · جو بیچا اس پر دباؤ",addItem:"+ اور چیز",total:"کل (ریال)",vat15:"VAT 15% (قیمت میں شامل)",discount:"رعایت %",notes:"نوٹ",pdf:"🖨 پرنٹ / PDF",wa:"💬 WhatsApp",save:"💾 محفوظ",newBill:"✅ نیا",paid:"پیسے مل گئے ✓",unpaid:"پیسے باقی",remind:"💬 یاد دلاؤ",history:"🧾 میرے بل",taxInvoice:"Simplified Tax Invoice",plainInvoice:"بل",quoteTitle:"کوٹیشن",subtotal:"جمع",vatAmt:"اس میں VAT 15%",discountAmt:"رعایت",billedTo:"نام:",item:"چیز",qty:"تعداد",price:"قیمت",amount:"رقم",docNo:"بل نمبر",date:"تاریخ",vatNo:"VAT نمبر (15 ہندسے)",phone:"موبائل / WhatsApp",city:"شہر",custPhone:"گاہک کا موبائل",moreOpts:"⚙ مزید اختیارات",vatWarn:"⚠ VAT نمبر 15 ہندسوں کا ہو",saved:"محفوظ ہو گیا ✓",itemPh:"مثلاً: سیب",notesPh:"",emptyHist:"ابھی کوئی بل نہیں۔",setup:"⚙ سامان سیٹ کرو",pName:"چیز کا نام",pPrice:"قیمت",pPhoto:"📷 تصویر",pAdd:"+ چیز شامل کرو",undo:"↩ واپس",deleted:"حذف ہو گیا",voice:"🔊 رقم سنو",backup:"⬇ بیک اپ",restore:"⬆ بحال کرو",open:"کھولو",del:"🗑",confirmDel:"یہ بل حذف کریں؟",confirmDelProd:"یہ چیز حذف کریں؟",fine:"ڈیٹا آپ کے فون میں رہتا ہے۔ ZATCA Phase-2 سسٹم نہیں ہے۔",editItems:"✏ چیزیں بدلو",paidQ:"گاہک نے پیسے دیے؟",done:"✅ ہو گیا",pin:"سیٹنگ PIN (اختیاری)",cashPaid:"💵 کیش مل گیا",payLater:"🕐 بعد میں دے گا",edit:"✏",tagline:"٢٠ سیکنڈ میں بل"}};
let loadedVat=null,lang=document.documentElement.dataset.lang||localStorage.getItem("aslam-lang")||"ar",mode="invoice",lastDeleted=null;
const fmt=n=>n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const digits=s=>(s||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d));
function phoneSA(s){let d=digits(s).replace(/\D/g,"");if(d.startsWith("00966"))d=d.slice(2);if(d.startsWith("966"))return d;if(d.startsWith("05"))return"966"+d.slice(1);if(d.startsWith("5")&&d.length===9)return"966"+d;if(d.startsWith("0"))return"966"+d.slice(1);return d}
const localDate=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const store=(k,v)=>v===undefined?JSON.parse(localStorage.getItem(k)||"null"):localStorage.setItem(k,JSON.stringify(v));
const vatValid=()=>/^\d{15}$/.test(digits($("vatNo").value).replace(/\D/g,""));
const vatOn=()=>loadedVat!==null?loadedVat&&vatValid():$("vatToggle").checked&&vatValid();
function peekDocNo(){return(mode==="invoice"?"INV-":"QT-")+new Date().getFullYear()+"-"+String((store("aslam-counter")||0)+1).padStart(4,"0")}
function consumeDocNo(docNo){const n=parseInt((docNo.match(/(\d+)$/)||[])[1])||0;if(n>(store("aslam-counter")||0))store("aslam-counter",n)}
function itemRow(name="",qty=1,price=""){const d=document.createElement("div");d.className="item";
 d.innerHTML=`<input class="i-name"><span class="qtywrap"><button type="button" class="q-minus">−</button><input class="i-qty" type="number" min="0" step="any"><button type="button" class="q-plus">+</button></span><input class="i-price" type="number" min="0" step="any" placeholder="0.00"><button type="button" class="i-del" aria-label="remove">✕</button>`;
 d.querySelector(".i-name").value=name;d.querySelector(".i-name").placeholder=L[lang].itemPh;
 const q=d.querySelector(".i-qty");q.value=qty;d.querySelector(".i-price").value=price;
 d.querySelector(".q-plus").onclick=()=>{q.value=(parseFloat(q.value)||0)+1;render()};
 d.querySelector(".q-minus").onclick=()=>{q.value=Math.max(0,(parseFloat(q.value)||0)-1);render()};
 d.querySelector(".i-del").onclick=()=>{lastDeleted={name:d.querySelector(".i-name").value,qty:q.value,price:d.querySelector(".i-price").value};d.remove();render();showUndo()};
 d.addEventListener("input",render);$("items").appendChild(d);return d}
function showUndo(){const t=$("toast");t.innerHTML="";const s=document.createElement("span");s.textContent=L[lang].deleted+" ";
 const b=document.createElement("button");b.textContent=L[lang].undo;b.onclick=()=>{if(lastDeleted)itemRow(lastDeleted.name,lastDeleted.qty,lastDeleted.price);t.hidden=true;render()};
 t.append(s,b);t.hidden=false;setTimeout(()=>t.hidden=true,6000)}
function totals(){let sub=0;const rows=[];
 document.querySelectorAll(".item").forEach(r=>{const name=r.querySelector(".i-name").value.trim(),qty=parseFloat(r.querySelector(".i-qty").value)||0,price=parseFloat(r.querySelector(".i-price").value)||0,amt=qty*price;sub+=amt;if(name||amt)rows.push({name,qty,price,amt})});
 const disc=sub*Math.min(100,Math.max(0,parseFloat($("discount").value)||0))/100,total=sub-disc;
 const vat=vatOn()?total-total/1.15:0;return{rows,sub,disc,vat,total}}
function tlvQr(){const enc=new TextEncoder(),t=totals();
 const fields=[$("bizName").value.trim(),digits($("vatNo").value).replace(/\D/g,""),new Date().toISOString().replace(/\.\d+Z$/,"Z"),t.total.toFixed(2),t.vat.toFixed(2)];
 let bytes=[];fields.forEach((v,i)=>{const b=enc.encode(v);bytes.push(i+1,b.length,...b)});
 return btoa(String.fromCharCode(...bytes))}
let currentPaid=false;function currentBill(){const t=totals();return{docNo:$("docNo").value,date:$("docDate").value,mode,cust:$("custName").value,custPhone:$("custPhone").value,
 items:t.rows.map(r=>({name:r.name,qty:r.qty,price:r.price})),discount:parseFloat($("discount").value)||0,vat:vatOn(),sub:t.sub,disc:t.disc,vatAmt:t.vat,total:t.total,notes:$("notes").value,paid:currentPaid}}
function render(){const t=L[lang],{rows,sub,disc,vat,total}=totals();
 $("pTitle").textContent=mode==="quote"?t.quoteTitle:(vatOn()?t.taxInvoice:t.plainInvoice);
 $("pBiz").textContent=$("bizName").value;
 $("pBizMeta").textContent=[vatOn()&&("VAT: "+digits($("vatNo").value).replace(/\D/g,"")),$("bizPhone").value,$("bizCity").value].filter(Boolean).join(" · ");
 $("pDocNo").textContent=$("docNo").value;$("pDate").textContent=$("docDate").value;
 $("pCust").textContent=$("custName").value+($("custPhone").value?" · "+$("custPhone").value:"");
 $("pItems").innerHTML=rows.map(r=>`<tr><td></td><td>${r.qty}</td><td>${fmt(r.price)}</td><td>${fmt(r.amt)}</td></tr>`).join("");
 [...$("pItems").rows].forEach((tr,i)=>tr.cells[0].textContent=rows[i].name);
 $("pSub").textContent=fmt(sub);$("pDisc").textContent="-"+fmt(disc);$("pDiscRow").style.display=disc?"flex":"none";
 $("pVatRow").style.display=vatOn()?"flex":"none";$("pVat").textContent=fmt(vat);
 $("pTotal").textContent=fmt(total);$("stickyTotal").textContent=fmt(total);$("pNotes").textContent=$("notes").value;
 $("vatWarn").textContent=($("vatToggle").checked&&!vatValid())?t.vatWarn:"";
 const qr=$("qrBox");qr.innerHTML="";
 if(mode==="invoice"&&vatOn()&&$("bizName").value.trim()&&window.QRCode)new QRCode(qr,{text:tlvQr(),width:118,height:118,correctLevel:QRCode.CorrectLevel.M});
 store("aslam-invoice-profile",{bizName:$("bizName").value,vatNo:$("vatNo").value,bizPhone:$("bizPhone").value,bizCity:$("bizCity").value,vat:$("vatToggle").checked});
 store("aslam-draft",currentBill());renderProducts()}
function products(){return store("aslam-products")||[]}
function renderProducts(){const box=$("products");if(!box)return;box.innerHTML="";
 products().forEach(p=>{const inBill=[...document.querySelectorAll(".item")].find(r=>r.querySelector(".i-name").value===p.name);
  const b=document.createElement("button");b.type="button";b.className="prod"+(inBill?" inbill":"");
  const linePrice=inBill?parseFloat(inBill.querySelector(".i-price").value)||0:p.price;
  b.innerHTML=(p.photo?`<img alt="">`:`<span class="prod-emoji">🛒</span>`)+`<span class="prod-name"></span><span class="prod-price${linePrice!==p.price?" edited":""}">${fmt(linePrice)}${linePrice!==p.price?" ✏":""}</span>`+(inBill?`<span class="prod-qty">${inBill.querySelector(".i-qty").value}</span>`:"");
  if(p.photo)b.querySelector("img").src=p.photo;b.querySelector(".prod-name").textContent=p.name;
  const ctr=document.createElement("span");ctr.className="tile-ctr";
  const minus=document.createElement("button");minus.type="button";minus.textContent="−";
  const plus=document.createElement("button");plus.type="button";plus.textContent="+";
  const change=d=>{const ex=[...document.querySelectorAll(".item")].find(r=>r.querySelector(".i-name").value===p.name);
   if(ex){const q=ex.querySelector(".i-qty");q.value=Math.max(0,(parseFloat(q.value)||0)+d)}else if(d>0)itemRow(p.name,1,p.price);render()};
  minus.onclick=e=>{e.stopPropagation();change(-1)};plus.onclick=e=>{e.stopPropagation();change(1)};
  ctr.append(minus,plus);b.appendChild(ctr);b.onclick=()=>change(1);box.appendChild(b)});
 renderProductList()}
function renderProductList(){const box=$("productList");if(!box)return;box.innerHTML="";
 products().forEach((p,i)=>{const el=document.createElement("div");el.className="hist";
  el.innerHTML=`<span><strong></strong> · ${fmt(p.price)}</span>`;el.querySelector("strong").textContent=p.name;
  const e=document.createElement("button");e.textContent=L[lang].edit;
  e.onclick=()=>{$("pName").value=p.name;$("pPrice").value=p.price;$("pPhoto").dataset.img=p.photo||"";$("pAdd").dataset.edit=i;$("pName").focus()};
  const del=document.createElement("button");del.textContent=L[lang].del;
  del.onclick=()=>{if(del.dataset.arm){const ps=products();ps.splice(i,1);store("aslam-products",ps);renderProducts()}else{del.dataset.arm="1";del.textContent=L[lang].confirmDelProd;setTimeout(()=>renderProductList(),4000)}};
  el.append(e,del);box.appendChild(el)})}
function history(){return store("aslam-bills")||[]}
function saveBill(){consumeDocNo($("docNo").value);const h=history(),bill={...currentBill(),paid:false,savedAt:Date.now()};
 const ex=h.findIndex(d=>d.docNo===bill.docNo);
 if(ex>=0)h[ex]={...bill,paid:bill.paid||h[ex].paid};else h.push(bill);
 store("aslam-bills",h);renderHistory();return bill}
function loadBill(d,skipSave){if(!skipSave&&totals().rows.length&&$("docNo").value!==d.docNo)saveBill();mode=d.mode||"invoice";loadedVat=!!d.vat;currentPaid=!!d.paid;$("docNo").value=d.docNo;$("docDate").value=d.date||localDate();
 $("custName").value=d.cust||"";$("custPhone").value=d.custPhone||"";$("discount").value=d.discount||0;$("notes").value=d.notes||"";
 $("items").innerHTML="";(d.items||[]).forEach(i=>itemRow(i.name,i.qty,i.price));
 if(!(d.items||[]).length)itemRow();syncMode();render();window.scrollTo({top:0,behavior:"smooth"})}
function renderHistory(){const t=L[lang],h=history(),box=$("history");box.innerHTML=h.length?"":`<p class="muted">${t.emptyHist}</p>`;
 h.slice().reverse().forEach(d=>{const el=document.createElement("div");el.className="hist";
  el.innerHTML=`<span><strong></strong><br><small>${fmt(d.total)} SAR · ${d.date}</small></span>`;
  el.querySelector("strong").textContent=`${d.docNo} · ${d.cust||"-"}`;
  const b=document.createElement("button");b.className=d.paid?"paid":"unpaid";b.textContent=d.paid?t.paid:t.unpaid;
  b.onclick=()=>{const hh=history();const i=hh.findIndex(x=>x.docNo===d.docNo);if(i<0)return;hh[i].paid=!hh[i].paid;store("aslam-bills",hh);renderHistory()};
  const o=document.createElement("button");o.textContent=t.open;o.onclick=()=>loadBill(d);
  const del=document.createElement("button");del.textContent=t.del;
  del.onclick=()=>{if(del.dataset.arm){store("aslam-bills",history().filter(x=>x.docNo!==d.docNo));renderHistory()}else{del.dataset.arm="1";del.textContent=t.confirmDel;del.classList.add("unpaid");setTimeout(()=>{delete del.dataset.arm;del.textContent=t.del;del.classList.remove("unpaid")},4000)}};
  el.append(b,o,del);
  if(!d.paid&&d.custPhone){const r=document.createElement("button");r.textContent=t.remind;
   r.onclick=()=>window.open(`https://wa.me/${phoneSA(d.custPhone)}?text=${encodeURIComponent(d.docNo+" — "+fmt(d.total)+" SAR")}`,"_blank");el.appendChild(r)}
  box.appendChild(el)})}
function billText(){const b=currentBill(),t=L[lang];
 return `${$("bizName").value}\n${b.docNo} · ${b.date}\n`+b.items.map(i=>`${i.name} ${i.qty} × ${fmt(i.price)} = ${fmt(i.qty*i.price)}`).join("\n")+
 (b.disc?`\n${t.discountAmt}: -${fmt(b.disc)}`:"")+(b.vat?`\n${t.vatAmt}: ${fmt(b.vatAmt)}`:"")+`\n${t.total}: ${fmt(b.total)} SAR`}
async function billImage(){const b=currentBill(),t=L[lang],c=document.createElement("canvas");
 c.width=800;c.height=340+b.items.length*56+260;const x=c.getContext("2d");
 x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#111827";x.font="bold 40px sans-serif";
 x.fillText($("bizName").value,40,70);x.font="26px sans-serif";if($("bizPhone").value)x.fillText($("bizPhone").value,520,70);
 x.fillText(b.docNo+" · "+b.date,40,115);
 if(b.cust)x.fillText(t.billedTo+" "+b.cust,40,155);
 if(b.vat)x.fillText("VAT: "+digits($("vatNo").value).replace(/\D/g,""),40,195);
 let y=260;b.items.forEach(i=>{x.fillText(`${i.name} ${i.qty} × ${fmt(i.price)}`,40,y);x.fillText(fmt(i.qty*i.price),620,y);y+=56});
 x.fillText(t.subtotal+": "+fmt(b.sub),40,y+10);y+=50;
 if(b.disc){x.fillText(t.discountAmt+": -"+fmt(b.disc),40,y);y+=50}
 if(b.vat){x.fillText(t.vatAmt+": "+fmt(b.vatAmt),40,y);y+=50}
 x.font="bold 40px sans-serif";x.fillText(t.total+": "+fmt(b.total)+" SAR",40,y+20);x.font="bold 30px sans-serif";x.fillStyle=b.paid?"#16a34a":"#dc2626";x.fillText(b.paid?t.paid:t.unpaid,40,y+75);x.fillStyle="#111827";
 const qrImg=$("qrBox").querySelector("img,canvas");
 if(qrImg){try{x.drawImage(qrImg,600,y-140,160,160)}catch{}}
 return new Promise(r=>c.toBlob(r,"image/png"))}
async function shareWA(){if(!$("bizName").value.trim()){document.querySelectorAll("details.more")[0].open=true;$("bizName").focus();$("bizName").scrollIntoView({behavior:"smooth",block:"center"});return}saveBill();const text=billText();
 try{const blob=await billImage(),file=new File([blob],$("docNo").value+".png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text});return}}catch(e){if(e.name==="AbortError")return}
 window.open(`https://wa.me/${phoneSA($("custPhone").value)}?text=${encodeURIComponent(text)}`,"_blank")}
let lastBillNo=null;function newBill(){const had=totals().rows.length;if(had){saveBill();lastBillNo=$("docNo").value;$("payModal").hidden=false}mode="invoice";$("custName").value="";$("custPhone").value="";$("discount").value=0;$("notes").value="";
 $("items").innerHTML="";itemRow();currentPaid=false;$("docDate").value=localDate();$("docNo").value=peekDocNo();syncMode();render();window.scrollTo({top:0,behavior:"smooth"})}
function saveBillIfItems(){if(totals().rows.length)saveBill()}
function syncMode(){$("modeInvoice").classList.toggle("active",mode==="invoice");$("modeQuote").classList.toggle("active",mode==="quote")}
function setMode(m){if(m===mode)return;saveBillIfItems();mode=m;$("docNo").value=peekDocNo();syncMode();render()}
function setLang(l){lang=l;localStorage.setItem("aslam-lang",l);document.documentElement.lang=l;document.documentElement.dir=L[l].dir;
 document.querySelectorAll("[data-i18n]").forEach(e=>{const k=e.dataset.i18n;if(L[l][k])e.textContent=L[l][k]});
 document.querySelectorAll(".i-name").forEach(i=>i.placeholder=L[l].itemPh);$("notes").placeholder=L[l].notesPh;
 render();renderHistory()}
$("addItem").onclick=()=>{itemRow();render()};
$("modeInvoice").onclick=()=>setMode("invoice");$("modeQuote").onclick=()=>setMode("quote");
$("pdfBtn").onclick=()=>{saveBillIfItems();window.print()};
$("waBtn").onclick=shareWA;
$("saveBtn").onclick=()=>{saveBill();$("saveBtn").textContent=L[lang].saved;setTimeout(()=>$("saveBtn").textContent=L[lang].save,1600)};
$("newBtn").onclick=newBill;
$("voiceBtn").onclick=()=>{const u=new SpeechSynthesisUtterance(fmt(totals().total));u.lang={ar:"ar-SA",en:"en-US",hi:"hi-IN",ur:"ur-PK"}[lang];speechSynthesis.speak(u)};
$("langSel").onchange=e=>setLang(e.target.value);
$("pAdd").onclick=()=>{const name=$("pName").value.trim(),price=parseFloat($("pPrice").value)||0;if(!name)return;
 const ps=products();const rec={name,price,photo:$("pPhoto").dataset.img||""};
 if($("pAdd").dataset.edit!==undefined&&$("pAdd").dataset.edit!==""){ps[+$("pAdd").dataset.edit]=rec;delete $("pAdd").dataset.edit;
  document.querySelectorAll(".item").forEach(r=>{if(r.querySelector(".i-name").value===rec.name)r.querySelector(".i-price").value=rec.price})}else ps.push(rec);
 store("aslam-products",ps);
 $("pName").value="";$("pPrice").value="";$("pPhoto").dataset.img="";render()};
$("pPhoto").onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();
 img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=200;const x=c.getContext("2d");
  const s=Math.min(img.width,img.height);x.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,200,200);
  $("pPhoto").dataset.img=c.toDataURL("image/jpeg",0.7)};img.src=URL.createObjectURL(f)};
$("backupBtn").onclick=()=>{const data={bills:history(),products:products(),profile:store("aslam-invoice-profile"),counter:store("aslam-counter")};
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));
 a.download="aslam-tools-backup.json";a.click()};
$("restoreFile").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{try{const d=JSON.parse(txt);
 store("aslam-bills",d.bills||[]);store("aslam-products",d.products||[]);store("aslam-counter",d.counter||0);
 if(d.profile)store("aslam-invoice-profile",d.profile);location.reload()}catch{alert("Invalid backup file")}})};
document.querySelectorAll("input").forEach(i=>i.addEventListener("input",render));
(function init(){const p=store("aslam-invoice-profile")||{};
 ["bizName","vatNo","bizPhone","bizCity"].forEach(k=>{if(p[k])$(k).value=p[k]});
 $("vatToggle").checked=!!p.vat;$("langSel").value=lang;
 const draft=store("aslam-draft");
 if(draft&&draft.items&&draft.items.length){loadBill(draft,true)}else{$("docDate").value=localDate();$("docNo").value=peekDocNo();itemRow();syncMode()}
 setLang(lang)})();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

$("cashBtn").onclick=()=>{const h=history(),i=h.findIndex(d=>d.docNo===lastBillNo);if(i>=0){h[i].paid=true;store("aslam-bills",h);renderHistory()}$("payModal").hidden=true};
$("laterBtn").onclick=()=>{$("payModal").hidden=true};
$("editToggle").onclick=()=>{$("editBox").hidden=!$("editBox").hidden};
$("vatToggle").addEventListener("change",()=>{loadedVat=null;render()});

$("settingsBtn").onclick=()=>{const on=document.body.classList.contains("settings");
 if(!on){const pin=localStorage.getItem("aslam-pin");if(pin&&prompt("PIN")!==pin)return}
 document.body.classList.toggle("settings");$("settingsBtn").textContent=document.body.classList.contains("settings")?"✕":"⚙"};
$("pinSet").addEventListener("change",e=>{const v=e.target.value.trim();if(v)localStorage.setItem("aslam-pin",v);else localStorage.removeItem("aslam-pin")});
