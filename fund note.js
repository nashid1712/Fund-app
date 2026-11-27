// FIRST OPEN = EMPTY - No default people
// Puthiya key, pazhaya data edukkilla
let students = JSON.parse(localStorage.getItem('FUND_FINAL_EMPTY_2026') || '[]');
let tx = JSON.parse(localStorage.getItem('FUND_FINAL_TX_2026') || '[]');
let current='';
function save(){localStorage.setItem('FUND_FINAL_EMPTY_2026',JSON.stringify(students));localStorage.setItem('FUND_FINAL_TX_2026',JSON.stringify(tx));}
function addStudent(){let n=newName.value.trim();let num=newNumber.value.trim();if(!n)return alert('Enter Name');if(!num)return alert('Enter Number');if(students.find(s=>s.name===n))return alert('Already Exists');students.push({name:n,number:num});newName.value='';newNumber.value='';save();renderManage();renderHome();}
function removeStudent(n){if(!confirm(n+' Remove Cheyyano?'))return;students=students.filter(s=>s.name!=n);tx=tx.filter(x=>x.name!=n);save();renderManage();renderHome();}
function showHome(){homePage.classList.remove('hidden');managePage.classList.add('hidden');detailPage.classList.add('hidden');renderHome();}
function openManage(){homePage.classList.add('hidden');managePage.classList.remove('hidden');detailPage.classList.add('hidden');renderManage();}
function openDetail(n){current=n;homePage.classList.add('hidden');managePage.classList.add('hidden');detailPage.classList.remove('hidden');renderDetail();}
function addTx(){let a=parseFloat(amount.value);let t=type.value;let nt=note.value.trim();if(!a)return alert('Enter Amount');let now=new Date();let d=now.toISOString().slice(0,10);let time=now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});tx.unshift({id:Date.now(),name:current,amount:a,type:t,note:nt,date:d,time:time});save();amount.value='';note.value='';renderDetail();renderHome();}
function delTx(id){if(!confirm('Delete Cheyyano?'))return;tx=tx.filter(x=>x.id!=id);save();renderDetail();renderHome();}
function calcPerson(name){let deposit=0,withdraw=0;tx.filter(x=>x.name==name).forEach(x=>{if(x.type=='in')deposit+=x.amount;if(x.type=='out')withdraw+=x.amount;});return {deposit,withdraw,balance:deposit-withdraw};}
function renderHome(){
  let td=0,tw=0;tx.forEach(x=>{if(x.type=='in')td+=x.amount;if(x.type=='out')tw+=x.amount;});
  totalBal.innerText='₹'+(td-tw);totalCount.innerText=students.length;
  let q=(searchBox.value||'').toLowerCase().trim();
  let filtered=students.filter(p=>{if(!q)return true;return p.name.toLowerCase().includes(q) || String(p.number).includes(q);});
  let html='';filtered.forEach(p=>{let c=calcPerson(p.name);let first=p.name.charAt(0).toUpperCase();html+=`<div class="person" onclick="openDetail('${p.name}')"><div class="flex"><div class="avatar">${first}</div><div><b>${p.name}</b><div class="small">Number ${p.number}</div></div></div><div style="text-align:right"><b style="color:${c.balance>=0?'#16a34a':'#dc2626'}">₹${c.balance}</b><div class="small">Balance</div></div></div>`;});
  if(students.length===0){studentList.innerHTML=`<div class="empty">👤 No People Yet<br><span style="font-size:13px">+ Add Person Click Cheythu Aale Cherku</span></div>`;}
  else if(filtered.length===0){studentList.innerHTML=`<div class="empty">🔍 No Result Found</div>`;}
  else{studentList.innerHTML=html;}
  countLabel.innerText=students.length+' People';
}
function renderManage(){let html='';students.forEach(p=>{let c=calcPerson(p.name);html+=`<div class="item"><div><b>${p.name}</b><div class="small">Number ${p.number} | Balance ₹${c.balance}</div></div><button onclick="removeStudent('${p.name}')" style="background:#fee2e2;color:#dc2626;border:none;padding:8px 12px;border-radius:8px;font-weight:700">Remove ✕</button></div>`});manageList.innerHTML=students.length===0?`<div class="empty">No People Yet</div>`:html;}
function renderDetail(){let person=students.find(s=>s.name===current);detailName.innerText=current;detailNumber.innerText=person?'Number '+person.number:'';let c=calcPerson(current);dBal.innerText='₹'+c.balance;fundNote.innerText=`Deposit ₹${c.deposit} - Withdraw ₹${c.withdraw} = Balance ₹${c.balance}`;let list=tx.filter(x=>x.name==current);let lh='';list.forEach(x=>{let label,amtText,amtColor;if(x.type=='in'){label='🟢 Deposit';amtText='+₹'+x.amount;amtColor='#16a34a';}else{label='🔴 Withdraw';amtText='-₹'+x.amount;amtColor='#dc2626';}let dstr=new Date(x.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});lh+=`<div class="item"><div><b>${label}</b><div class="small">${x.note?x.note+' | ':''}${dstr} ${x.time||''}</div></div><div style="text-align:right"><b style="color:${amtColor}">${amtText}</b><br><button onclick="delTx(${x.id})" style="color:red;border:none;background:none">Delete</button></div></div>`;});detailList.innerHTML=lh||'No Transactions';}
renderHome();