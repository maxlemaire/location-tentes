const fs=require('node:fs')
const root='t-rental-v40/gestion/'
const edit=(file,items)=>{
 let s=fs.readFileSync(root+file,'utf8')
 for(const [a,b] of items){
 if(!s.includes(a))throw Error(file+' source incompatible '+a.slice(0,30))
 s=s.replace(a,b)
 }
 fs.writeFileSync(root+file,s)
}
edit('index.html',[['<span>V40</span>','<span>V43</span>'],['src="gestion.js"','src="gestion.js?v=43"'],['<summary>Installer sur iPhone</summary>','<summary>Installer sur iPhone</summary><p>Si ton ancienne icône affiche « Essai privé · RC8 », ajoute cette page à ton écran d’accueil depuis Safari et ouvre la nouvelle icône V43.</p>']])
edit('gestion.js',[
["const state=r.statut===","const state=pending&&last==='devis'&&!r.livraison?'Nouveau tarif à signer':r.statut==="],
["if(pending){\n if(r.livraison){",`if(pending){
 if(r.numero&&(!r.livraison||(r.frais>0&&last!=='retrait393'))){
 const panel=node(actions,'details','')
 node(panel,'summary','Modifier le tarif de location')
 node(panel,'p','Indique le nouveau total après réduction, hors transport et caution. Le locataire recevra un nouveau PDF à signer. La réservation restera en attente.')
 const input=node(node(panel,'label','Nouveau prix de location (€) '),'input','')
 Object.assign(input,{type:'text',inputMode:'decimal',maxLength:10,autocomplete:'off',placeholder:'Total après réduction'})
 const output=node(panel,'p','')
 output.setAttribute('aria-live','polite')
 input.style.maxWidth='100%'
 const before=Math.round(r.total*100),fee=Math.round((r.frais||0)*100)
 const money=n=>(n/100).toLocaleString('fr-BE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'
 const send=shortcut19(panel,'Envoyer le nouveau tarif à signer',()=>{
 const n=preview()
 if(!n||busy||!confirm('Dossier '+r.ref+' · '+r.client+'\\n'+output.textContent+'\\nEnvoyer le devis à '+r.email+' et demander une nouvelle signature ?'))return
 run(async()=>{
 await request('/rest/v1/rpc/tr43_prix',{s:r.scenario,rev:r.revision,prix:n/100})
 await load()
 })
 },'green')
 function preview(){
 const v=input.value.trim().replace(',','.')
 const n=/^\\d{1,7}(?:\\.\\d{1,2})?$/.test(v)?Math.round(Number(v)*100):0
 const ok=n>=100&&n<before
 send.hidden=!ok
 const deposit=Math.round(n*15/100)
 output.textContent=ok?'Remise de '+money(before-n)+' · Location '+money(n)+' · Transport '+money(fee)+' · Acompte '+money(deposit)+' · Solde '+money(n+fee-deposit)+' · Caution inchangée '+money(Math.round(r.caution*100)):v?'Saisis un montant entre 1 € et '+money(before-1)+'.':''
 return ok?n:0
 }
 input.oninput=preview
 preview()
 }
 if(r.livraison){`],
["node(card,'hr','');const actions=", "if(r.remise43>0)node(card,'p','Remise incluse · '+eur(r.remise43));node(card,'hr','');const actions="],
["if(path===paramPath&&res.status===422)","if(path==='/rest/v1/rpc/tr43_prix'&&res.status===409)throw Error('Actualise le dossier et vérifie le dernier envoi, le délai de suivi et le tarif de livraison éventuel.')\n if(path===paramPath&&res.status===422)"],
["Contrat V40 · ","Contrat · "],
["(r.signrev?'Accord · R'+r.signrev:'Demande de devis')+' · '+new Date(r.signe).toLocaleString('fr-BE',{timeZone:'Europe/Brussels'})","(r.signrev?'Accord · R'+r.signrev+' · '+new Date(r.signe).toLocaleString('fr-BE',{timeZone:'Europe/Brussels'}):last==='devis'?'Nouvelle signature attendue':'Demande de devis')"]
])

