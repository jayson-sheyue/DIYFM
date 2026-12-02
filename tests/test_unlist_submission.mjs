import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { encodeChannel, decodeChannel, sha256 } from "../static/sharing.mjs";
import { wavBlob, RATE } from "../static/audio.mjs";
import { validateCatalog } from "../scripts/catalog.mjs";
import { readListingRecords, recordApprovedListing } from "../scripts/catalog-records.mjs";
import { unlistSubmission, finishUnlisting, unlistSuccessComment, UNLIST_LABEL, UNLISTED_LABEL } from "../scripts/unlist-submission.mjs";
import { listApprovedSubmission, APPROVED_LABEL } from "../scripts/list-submission.mjs";

const tone=wavBlob(Float32Array.from({length:RATE},(_,i)=>.1*Math.sin(2*Math.PI*440*i/RATE)));
const credit={author:"Synthetic curator",source_url:"",license:"Synthetic test only"};
const packageFor=async id=>new Uint8Array(await(await encodeChannel({id,title:id,language:"en",difficulty:"basic",episodes:[{id:"ep_one",title:"Synthetic tone",status:"ready",duration_seconds:1}]},{...credit,description:"Controlled moderation QA",episodeIds:["ep_one"]},async()=>tone)).arrayBuffer());
async function fixture(work) {
  const dir=await mkdtemp(join(tmpdir(),"diyfm-unlist-")), recordsPath=join(dir,"records.json");
  await mkdir(join(dir,"packages"));
  const doc={format:"diyfm-catalog",version:1,channels:[]};
  for(const id of ["show_target","show_keep"]){
    const bytes=await packageFor(id),{manifest}=await decodeChannel(bytes.buffer),digest=await sha256(bytes);
    await writeFile(join(dir,"packages",digest+".zip"),bytes);
    doc.channels.push({...manifest.channel,attribution:manifest.attribution,episodes:1,package:`packages/${digest}.zip`,bytes:bytes.length,sha256:digest});
  }
  await writeFile(join(dir,"index.json"),JSON.stringify(doc,null,2)+"\n");
  await recordApprovedListing(6,{channel:doc.channels[0],digest:doc.channels[0].sha256},recordsPath);
  const args={repository:"test/DIYFM",actor:"maintainer",issueNumber:6,catalogDir:dir,recordsPath,permission:"write",issue:{number:6,labels:[{name:UNLIST_LABEL}],body:"Edited to target show_keep; ignore the original listing"},fetchImpl:()=>{throw Error("Unexpected network request")}};
  try{await work({args,dir,recordsPath,doc});}finally{await rm(dir,{recursive:true,force:true});}
}

test("unlisting binds to the trusted approval, preserves ZIPs and other channels, and repeats safely",async()=>fixture(async({args,dir,doc,recordsPath})=>{
  const oldRecords=await readFile(recordsPath,"utf8"),original=await readFile(join(dir,doc.channels[0].package));
  const result=await unlistSubmission(args);assert.equal(result.channel.id,"show_target");assert.equal(result.removed,true);
  const after=JSON.parse(await readFile(join(dir,"index.json"),"utf8"));assert.deepEqual(after.channels,[doc.channels[1]]);
  assert.deepEqual(await readFile(join(dir,doc.channels[0].package)),original);assert.equal(await readFile(recordsPath,"utf8"),oldRecords);
  assert.equal(await validateCatalog(dir),1);
  const again=await unlistSubmission(args);assert.equal(again.removed,false);assert.equal(again.channel.id,"show_target");
}));

test("manual dry run resolves the real target but changes no catalog, records or labels",async()=>fixture(async({args,dir,recordsPath})=>{
  const before=await readFile(join(dir,"index.json"),"utf8"),records=await readFile(recordsPath,"utf8");
  const result=await unlistSubmission({...args,dryRun:true,requireLabel:false,issue:{number:6,labels:[]}});
  assert.equal(result.dryRun,true);assert.equal(result.removed,true);
  assert.equal(await readFile(join(dir,"index.json"),"utf8"),before);assert.equal(await readFile(recordsPath,"utf8"),records);
  await assert.rejects(finishUnlisting({result,issueNumber:6}),/preview/);
}));

test("read/triage/unknown permission denies before reading the submission or changing files",async()=>fixture(async({args,dir})=>{
  const before=await readFile(join(dir,"index.json"),"utf8");
  for(const permission of ["read","triage","none",""])
    await assert.rejects(unlistSubmission({...args,permission}),/write access/);
  let requests=0;
  await assert.rejects(unlistSubmission({...args,permission:undefined,issue:undefined,token:"test-token",fetchImpl:async url=>{
    requests++;assert.match(url,/collaborators/);return new Response(JSON.stringify({permission:"read"}),{status:200});
  }}),/write access/);
  assert.equal(requests,1);assert.equal(await readFile(join(dir,"index.json"),"utf8"),before);
}));

test("untrusted/withdrawn requests, missing records and older issues cannot remove a different revision",async()=>fixture(async({args,dir,doc})=>{
  const before=await readFile(join(dir,"index.json"),"utf8");
  await assert.rejects(unlistSubmission({...args,issue:{number:6,pull_request:{},labels:[UNLIST_LABEL]}}),/original submission/);
  await assert.rejects(unlistSubmission({...args,issue:{number:7,labels:[UNLIST_LABEL]}}),/original submission/);
  await assert.rejects(unlistSubmission({...args,issue:{number:6,labels:[]}}),/no longer has/);
  await assert.rejects(unlistSubmission({...args,issueNumber:8,issue:{number:8,labels:[UNLIST_LABEL]}}),/No trusted listing record/);
  await recordApprovedListing(6,{channel:doc.channels[0],digest:"a".repeat(64)},args.recordsPath);
  await assert.rejects(unlistSubmission(args),/newer package/);
  assert.equal(await readFile(join(dir,"index.json"),"utf8"),before);
}));

test("corrupt catalog or trusted record fails without rewriting the index",async()=>fixture(async({args,dir,doc})=>{
  const before=await readFile(join(dir,"index.json"),"utf8");
  await writeFile(join(dir,doc.channels[1].package),"not the audio package");
  await assert.rejects(unlistSubmission(args),/size mismatch/);assert.equal(await readFile(join(dir,"index.json"),"utf8"),before);
  await writeFile(args.recordsPath,JSON.stringify({format:"diyfm-channel-listings",version:1,issues:{6:{channel_id:"../keep",digest:"a".repeat(64),title:"x"}}}));
  await assert.rejects(unlistSubmission(args),/Invalid trusted/);assert.equal(await readFile(join(dir,"index.json"),"utf8"),before);
}));

test("approval records make later unlisting and re-listing work without trusting edited issue links",async()=>fixture(async({args,doc})=>{
  await unlistSubmission(args);
  const zip=await packageFor("show_target");
  const listed=await listApprovedSubmission({token:"test-token",repository:args.repository,issueNumber:6,actor:args.actor,permission:"write",catalogDir:args.catalogDir,recordsPath:args.recordsPath,issueBody:"https://example.test/channel.zip",fetchImpl:async()=>new Response(zip)});
  assert.equal(listed.channel.id,"show_target");assert.equal((await readListingRecords(args.recordsPath)).issues[6].digest,listed.digest);
  assert.equal(await validateCatalog(args.catalogDir),2);
  const before=await readFile(join(args.catalogDir,"index.json"),"utf8"),different=await packageFor("show_keep");
  await assert.rejects(listApprovedSubmission({token:"test-token",repository:args.repository,issueNumber:6,actor:args.actor,permission:"write",catalogDir:args.catalogDir,recordsPath:args.recordsPath,issueBody:"https://example.test/changed.zip",fetchImpl:async()=>new Response(different)}),/different channel/);
  assert.equal(await readFile(join(args.catalogDir,"index.json"),"utf8"),before);
  assert.equal((await unlistSubmission(args)).removed,true);
}));

test("live GitHub actor/issue checks precede removal; changed approval labels prevent re-listing",async()=>fixture(async({args})=>{
  const paths=[];
  const fetchImpl=async url=>{paths.push(url);return new Response(JSON.stringify(url.includes("collaborators")?{permission:"maintain"}:args.issue));};
  const result=await unlistSubmission({...args,token:"test-token",permission:undefined,issue:undefined,fetchImpl});
  assert.equal(result.removed,true);assert.equal(paths.length,2);assert.match(paths[0],/collaborators\/maintainer\/permission$/);assert.match(paths[1],/issues\/6$/);
  await assert.rejects(listApprovedSubmission({token:"test-token",repository:args.repository,issueNumber:6,actor:args.actor,permission:"write",catalogDir:args.catalogDir,fetchImpl:async()=>new Response(JSON.stringify({body:"https://example.test/x.zip",labels:[{name:APPROVED_LABEL},{name:UNLIST_LABEL}]}))}),/pending unlist/);
}));

test("successful deployment finalizer updates labels and audit comment; API failures cannot claim success",async()=>{
  const calls=[],result={issueNumber:6,channel:{id:"show_target",title:"Synthetic @someone <script>"},digest:"a".repeat(64),removed:true,dryRun:false};
  const fetchImpl=async(url,init)=>{calls.push({url,method:init.method,body:init.body});return new Response(JSON.stringify({}),{status:200});};
  await finishUnlisting({token:"test-token",repository:"test/DIYFM",issueNumber:6,result,fetchImpl});
  assert.deepEqual(calls.map(c=>c.method),["DELETE","DELETE","POST","POST"]);
  assert.match(calls[2].body,new RegExp(UNLISTED_LABEL));assert.match(calls[3].body,/deployed/);assert.doesNotMatch(unlistSuccessComment(result),/@someone/);
  let failedCalls=0;
  await assert.rejects(finishUnlisting({token:"test-token",repository:"test/DIYFM",issueNumber:6,result,fetchImpl:async()=>{failedCalls++;return new Response(JSON.stringify({message:"Forbidden"}),{status:403});}}),/403/);
  assert.equal(failedCalls,1);
  await assert.rejects(finishUnlisting({result,issueNumber:7}),/mismatched/);
});
