require('./v43.cjs')
const fs=require('node:fs')
const root='t-rental-v40/'
let file=root+'gestion/index.html'
fs.writeFileSync(file,fs.readFileSync(file,'utf8').replaceAll('V43','V44').replace('?v=43','?v=44'))
file=root+'gestion/gestion.js'
let js=fs.readFileSync(file,'utf8')
let start=js.indexOf('if(r.numero&&(!r.livraison||(r.frais>0')
let end=js.indexOf('if(r.numero&&(!r.livraison||signed)',start)
if(start<0||end<=start)throw Error('Version gestion inattendue')
js=js.slice(0,start)+"if(r.numero){\n const reply=node(actions,'a','Écrire au demandeur avant de décider')\n reply.href='mailto:'+encodeURIComponent(r.email).replace('%40','@')+'?subject='+encodeURIComponent('T-Rental · '+r.ref)\n const panel=node(actions,'details','')\n panel.style.margin='1rem 0'\n panel.open=!!(r.message||r.livraison||r.derogation==='oui')\n node(panel,'summary','Modifier le tarif ou répondre à la demande')\n node(panel,'p','Le locataire recevra le nouveau contrat à signer. Tu le contresigneras ensuite. Les dates restent à confirmer.')\n const field44=(label,value)=>{\n const el=node(node(panel,'label',label),'input','')\n Object.assign(el,{type:'text',inputMode:'decimal',maxLength:10,value:String(value).replace('.',',')})\n el.style.maxWidth='100%'\n return el\n }\n const price=field44('Location après réduction (€)',r.total)\n let mode,fee\n if(r.livraison){\n mode=node(node(panel,'label','Transport'),'select','')\n node(mode,'option','Proposer le transport payant').value='livrer'\n node(mode,'option','Proposer le retrait et le retour à Huy').value='retrait'\n mode.value=last==='retrait393'?'retrait':'livrer'\n fee=field44('Frais de transport (€)',r.frais||'')\n }\n const note=node(node(panel,'label','Modalités proposées dans le contrat ('+r.lang.toUpperCase()+')'),'textarea','')\n note.maxLength=320;note.rows=4;note.style.width='100%';note.style.boxSizing='border-box'\n note.placeholder='Par exemple, retrait à Huy à 17 h et retour à 10 h.'\n note.value=r.clauses44||''\n node(panel,'small','320 caractères. Précise ici ce que tu acceptes. Les remarques du client ne sont pas reprises automatiquement. Utilise les champs ci-dessus pour les montants.')\n const output=node(panel,'p','')\n output.setAttribute('aria-live','polite')\n const money=n=>(n/100).toLocaleString('fr-BE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'\n const cents=e=>/^\\d{1,7}([.,]\\d{1,2})?$/.test(e.value.trim())?Math.round(Number(e.value.trim().replace(',','.'))*100):-1\n const send=shortcut19(panel,'Envoyer la proposition à signer',()=>{\n const data=preview()\n if(!data||busy||!confirm('Dossier '+r.ref+' · '+r.client+'\\n'+output.textContent+'\\n'+data.note+'\\nEnvoyer à '+r.email+' pour une nouvelle signature ?'))return\n run(async()=>{\n await request('/rest/v1/rpc/tr44_proposer',data)\n await load()\n })\n },'green')\n function preview(){\n const n=cents(price),pick=mode?.value==='retrait',f=fee&&!pick?cents(fee):0\n if(fee)fee.parentElement.hidden=pick\n const msg=note.value.normalize('NFC').replace(/\\s+/g,' ').trim()\n const before=Math.round(r.total*100),deposit=Math.round(n*15/100)\n const err=n<100||n>before?'Indique un prix de location entre 1 € et '+money(before)+'.':fee&&!pick&&(f<=0||f>999900)?'Indique le prix du transport ou choisis le retrait à Huy.':/[^ -~À-ÿ€’œ–«»°]|[^ ]{41}/.test(msg)||msg.length>320?'Vérifie les caractères et les mots de plus de 40 caractères.':n===before&&f===Math.round((r.frais||0)*100)&&!pick&&msg===(r.clauses44||'')&&Date.parse(r.signe)+604800000>Date.now()?'Aucune modification pour le moment.':''\n send.hidden=!!err\n output.textContent=err||('Remise supplémentaire '+money(before-n)+' · Location '+money(n)+' · '+(f?'Transport '+money(f):'Retrait à Huy')+' · Total '+money(n+f)+' · Acompte '+money(deposit)+' · Solde '+money(n+f-deposit)+' · Caution inchangée '+money(Math.round(r.caution*100)))\n return err?null:{s:r.scenario,rev:r.revision,prix:n/100,transport:f/100,retrait:pick,note:msg}\n }\n for(const el of [price,fee,mode,note])if(el)el.oninput=el.onchange=preview\n preview()\n }\n "+js.slice(end)
js=js.replace("if(r.message)node(card,'p','Remarques · '+r.message)","if(r.message)node(card,'p','Demande particulière · '+r.message);if(r.clauses44)node(card,'p','Modalités de la proposition · '+r.clauses44)")
.replaceAll('tr43_prix','tr44_proposer').replace('Nouveau tarif à signer','Proposition à signer')
.replace('if(auth)throw Error','if(path.endsWith("tr44_proposer")&&res.status===422)throw Error("Vérifie les montants et les modalités avant envoi.")\\n if(auth)throw Error'.replace('\\n','\n'))
fs.writeFileSync(file,js)
file=root+'app.js'
let app=fs.readFileSync(file,'utf8')
if(!app.includes('quote32=()=>null\n if(quote)')||!app.includes("op:'accepter',retrait393"))throw Error('Version suivi inattendue')
app=app.replace('quote32=()=>null\n if(quote)',`quote32=()=>null
 if(r.clauses44&&!no&&!cancelled){
 const section=document.createElement('section')
 section.className='summary'
 const title=document.createElement('strong')
 title.textContent=L('Modalités particulières','Bijzondere afspraken')
 const details=document.createElement('p')
 details.textContent=r.clauses44
 section.append(title,details)
 if(quote){
 const lab=document.createElement('label')
 const check=document.createElement('input')
 check.type='checkbox';check.id='accord44';check.style.width='auto'
 lab.append(check,document.createTextNode(L(' Je confirme avoir lu et accepté ces modalités.',' Ik heb deze afspraken gelezen en ga ermee akkoord.')))
 section.append(lab)
 $('#acceptName').parentElement.before(section)
 }else $('#sendStatus').before(section)
 }
 if(quote)`)
.replace('const encre=approve?quote32():null',`if(approve&&$('#accord44')&&!$('#accord44').checked){note.textContent=L('Confirme les modalités avant de signer.','Bevestig de afspraken voor je ondertekent.');return}
 const encre=approve?quote32():null`)
.replace("op:'accepter',retrait393","op:'accepter',accord44:!!$('#accord44')?.checked,retrait393")
fs.writeFileSync(file,app)

