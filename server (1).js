const express = require('express');
const webpush = require('web-push');
const path = require('path');
const fs = require('fs');
require('dotenv').config();
const app = express();
app.use(express.json({limit:'100kb'}));
const PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY;
const PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY;
const SUBJECT = process.env.VAPID_SUBJECT;
if (PUBLIC_KEY && PRIVATE_KEY && SUBJECT) webpush.setVapidDetails(SUBJECT, PUBLIC_KEY, PRIVATE_KEY);
const STORE = path.join(__dirname, 'subscriptions.json');
function readSubs(){ try{return JSON.parse(fs.readFileSync(STORE,'utf8'));}catch(_){return [];} }
function writeSubs(s){fs.writeFileSync(STORE,JSON.stringify(s,null,2));}
app.get('/api/health',(req,res)=>res.json({ok:true,pushConfigured:!!(PUBLIC_KEY&&PRIVATE_KEY&&SUBJECT)}));
app.get('/api/vapid-public-key',(req,res)=>{
  if(!PUBLIC_KEY || !PRIVATE_KEY || !SUBJECT) return res.status(503).json({error:'Push server is not configured'});
  res.json({publicKey:PUBLIC_KEY});
});
app.post('/api/subscribe',(req,res)=>{
  if(!req.body || !req.body.endpoint) return res.status(400).json({error:'Invalid subscription'});
  const subs=readSubs();
  if(!subs.some(s=>s.endpoint===req.body.endpoint)) subs.push(req.body);
  writeSubs(subs); res.status(201).json({ok:true});
});
app.post('/api/send',async(req,res)=>{
  if(!PUBLIC_KEY || !PRIVATE_KEY || !SUBJECT) return res.status(503).json({error:'Push server is not configured'});
  const payload=JSON.stringify({title:String(req.body.title||'My Money Alert').slice(0,100),body:String(req.body.body||'إشعار تجريبي').slice(0,500)});
  const subs=readSubs(); let sent=0; const keep=[];
  for(const sub of subs){
    try{await webpush.sendNotification(sub,payload);sent++;keep.push(sub);}
    catch(err){if(err.statusCode!==404 && err.statusCode!==410) keep.push(sub);}
  }
  writeSubs(keep);
  if(!sent) return res.status(404).json({error:'لا يوجد جهاز مشترك بعد. افتحي الموقع واضغطي إرسال إشعار تجريبي.'});
  res.json({ok:true,sent});
});
app.use(express.static(path.join(__dirname,'public')));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`My Money Alert listening on ${port}`));
