import { checkCutouts, inspect } from "../scripts/check-cutout.mjs";
import { test } from "node:test";
import vm from "node:vm";
import assert from "node:assert/strict";
import { read } from "../scripts/project.mjs";
import { review } from "../scripts/check-script.mjs";
import { analyze } from "../scripts/analyze-performance.mjs";
import { plan, isProof } from "../scripts/plan-content.mjs";
import { resolveScenes } from "../scripts/voice-settings.mjs";
import { choose, contrast, palettes, validateColors } from "../scripts/palettes.mjs";
import { approved, draw, palettePool, stylePool } from "../scripts/pick-look.mjs";
const input = () => read("examples/buyer.json");
test("all thirteen themes pass primary, secondary, accent and CTA contrast", () => {
  assert.equal(Object.keys(palettes).length,13);
  for (const p of Object.values(palettes)) validateColors(p);
  const p=palettes["oat-cherry"];
  assert.throws(()=>validateColors({...p,ink:p.bg}));
  assert.throws(()=>validateColors({...p,onCta:p.cta}));
});
test("auto, specific and old briefs", () => {
  assert.equal(choose({}),null);
  assert.equal(choose(input()).key,"sage-ink");
  assert.equal(choose({...input(),palette:"ice-cobalt"}).key,"ice-cobalt");
  assert.ok(["plum-sorbet","night-lime"].includes(choose({...input(),productHex:"#FFFDF7"}).key));
  assert.ok(choose({palette:"sage-ink",productHex:"#DAEFE4"}).checkEdges);
  assert.throws(()=>choose({palette:"__proto__"}));
  assert.throws(()=>choose({...input(),productHex:"invalid"}));
});
test("one self-contained script with alternate hooks and a verified decision",()=>{
  const p=plan(input());
  assert.equal(p.status,"draft");
  assert.equal(p.ideas.length,2);
  assert.equal(p.ideas[0].hooks.length,3);
  assert.equal(p.rejected.length,1);
  assert.equal(resolveScenes(p.scenes).length,4);
  assert.equal(p.scenes[1].text,p.proof.fact);
  assert.match(p.scenes.at(-1).text,/tabel ukurannya di keranjang bawah/);
  assert.deepEqual(p.board.map(b=>b.id),p.scenes.map(s=>s.id));
});
test("reconsider buyer focus and match TikTok",()=>{
  const b=input();
  const p=plan({...b,decision:"potongan", platform:"tiktok"});
  assert.equal(p.proof.kind,"photo");
  assert.match(p.scenes.at(-1).text,/foto depannya di keranjang kuning/);
  assert.throws(()=>plan({...b,identity:"Part 2"}));
});
test("no guessed proof or accidental pivot to an unrelated angle",()=>{
  const b=input();
  for (const kind of ["photo","ai","footage","unknown"]) {
    b.evidence[0].kind=kind;
    assert.equal(plan(b).status,"revise");
    assert.equal(plan(b).scenes,undefined);
  }
  assert.equal(isProof({...b.evidence[0],kind:"footage",claim:"demo"}),true);
  assert.equal(plan({...input(),decision:"gaya"}).status,"revise");
  assert.throws(()=>plan({...b,evidence:[b.evidence[0],b.evidence[0]]}));
});
test("reject teaser dependency, unsupported proof, missing CTA check and vague review",()=>{
  const b=input();
  b.angles[0].action="Tunggu kelanjutannya di part 2";
  assert.equal(plan(b).status,"revise");
  const qa=read("examples/qa-buyer.json");
  assert.ok(review(qa).pass);
  for (const k of ["standalone","destinationChecked","decisionAnswered","revision"])
    assert.equal(review({...qa,buyerReview:{...qa.buyerReview,[k]:false}}).pass,false);
  qa.proof[0].kind="ai";
  assert.equal(review(qa).pass,false);
  delete qa.buyerReview;
  assert.equal(review(qa).pass,false);
});
test("isolate palette experiments and describe weak stages without dividing by zero",()=>{
  const b=read("examples/performance.json");
  const [a,c]=b.rows;
  a.palette="sage-ink"; c.palette="night-lime";
  assert.throws(()=>analyze(b));
  c.hook=a.hook;
  b.variable="palette";
  assert.equal(analyze(b).diagnostics[0].variable,"firstShot");
  a.held3=400;
  assert.equal(analyze(b).diagnostics[0].variable,"cta");
  a.clicks=30;
  assert.equal(analyze(b).diagnostics[0].variable,"demo");
  a.orders=a.clicks=0;
  assert.equal(analyze(b).diagnostics[0].variable,null);
});

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { audit } from "../scripts/project.mjs";
test("ten approved preview choices have stable IDs, colors and contrast",()=>{
  const expected=[
    ["oat-cherry","#FFF1DA"],["ice-cobalt","#DBF1FF"],["sage-ink","#DAEFE4"],
    ["lilac-berry","#EDE7FF"],["butter-teal","#FFF2AC"],["dusty-rose","#F6D9E3"],
    ["urban-mist","#E6E9ED"],["aqua-turquoise","#9ADCE0"],["denim-blue","#B5CDE5"],["pistachio","#DEE8B0"]
  ];
  for (const [id,bg] of expected) {
    const p=choose({palette:id,productHex:"#393632"});
    assert.equal(p.bg,bg);
    assert.equal(p.key,id);
    assert.equal(p.checkEdges,false);
  }
});
test("gallery and production use identical color values",()=>{
  const html=fs.readFileSync("Palet-Affiliate.html","utf8");
  assert.deepEqual(JSON.parse(html.split('id="colors">')[1].split("</script>")[0]),palettes);
  assert.throws(()=>choose({palette:"auto",category:0}));
});
test("gallery displays ten preview choices first and keeps three original extras",()=>{
  const html=fs.readFileSync("Palet-Affiliate.html","utf8");
  const colors=html.split('id="colors">')[1].split("</script>")[0];
  const script=html.split("<script>")[1].split("</script>")[0];
  const cards=[];
  const count={textContent:""};
  const copy={value:"",addEventListener(){}};
  const nodes={
    "#colors":{textContent:colors},"#paletteCount":count,
    "#photo":{},"#copy":copy,"#reset":{},"section":{appendChild(card){cards.push(card)}}
  };
  const document={
    querySelector(selector){return nodes[selector]},
    createElement(){return {style:{setProperty(){}},querySelector(){return {textContent:""}}}}
  };
  vm.runInNewContext(script,{document,URL});
  assert.equal(count.textContent,"13");
  assert.equal(cards.length,13);
  const order=["oat-cherry","ice-cobalt","sage-ink","lilac-berry","butter-teal","dusty-rose","urban-mist","aqua-turquoise","denim-blue","pistachio","peach-cocoa","plum-sorbet","night-lime"];
  for (const [i,key] of order.entries()) {
    assert.ok(cards[i].innerHTML.includes(String(i+1).padStart(2,'0')+' &nbsp; / &nbsp; '+key));
    assert.ok(!cards[i].innerHTML.includes("undefined"));
  }
});
test("reject synthetic or stale QA, build presets 7–10 and keep review private",t=>{
  const base=fs.mkdtempSync(path.join(os.tmpdir(),"buyer-review-"));
  t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const write=(f,v)=>fs.writeFileSync(path.join(base,f),JSON.stringify(v));
  const brief=read("examples/footage.json");
  const qa=read("examples/qa-buyer.json");
  const tr={fps:30,delay:8,totalFrames:450,scenes:qa.approvedText.slice(0,3).map((text,i)=>({
    text,id:"beat"+i,startFrame:i?150*i:8,endFrame:150*(i+1)-25
  }))};
  const build=()=>spawnSync(process.execPath,["scripts/create-project.mjs",path.join(base,"brief.json"),path.join(base,"project"+brief.style)],{encoding:"utf8"});
  write(brief.transcript,tr);
  write("brief.json",brief);
  write(brief.qa,qa);
  assert.match(build().stderr,/real buyer review/);
  delete qa.synthetic;
  write(brief.qa,qa);
  assert.match(build().stderr,/transcript differs/);
  qa.approvedText=tr.scenes.map(s=>s.text);
  write(brief.qa,qa);
  // File fixtures exercise packaging only. No decoding or real product claims.
  for (const f of [brief.voice,brief.shots[0].media]){
    const file=path.join(base,"public",f);
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,"fixture");
  }
  for (const style of [7,8,9,10]){
    brief.style=style;
    write("brief.json",brief);
    const run=build();
    assert.equal(run.status,0,run.stderr);
    const m=audit(path.join(base,"project"+style));
    assert.equal(m.palette.key,"oat-cherry");
    assert.ok(m.files.includes("src/theme.json") && !m.files.includes(brief.qa));
  }
});

test("looks are drawn from the full pool without repeats",()=>{
  const used=[];
  for(let i=0;i<10;i++)used.push(draw(approved,used));
  assert.equal(new Set(used).size,10);
  for(let i=0;i<200;i++){const x=draw(approved,used);assert.notEqual(x,used.at(-1));used.push(x);}
  assert.ok(!stylePool(false).some(s=>s===7||s===9) && stylePool(true).length===10);
  assert.ok(palettePool("#1a1a1a").every(id=>contrast("#1a1a1a",palettes[id].bg)>=3));
  assert.ok(palettePool("#f5f5f5").length>=5);
});
test("pick-look locks one look per brief and the builder refuses a missing palette",t=>{
  const base=fs.mkdtempSync(path.join(os.tmpdir(),"look "));
  t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const run=(...a)=>spawnSync(process.execPath,a,{encoding:"utf8"});
  const file=path.join(base,"job","brief.json");
  fs.mkdirSync(path.dirname(file));
  fs.writeFileSync(file,JSON.stringify({slug:"tas",platform:"shopee",category:4}));
  assert.match(run("scripts/create-project.mjs",file,path.join(base,"out")).stderr,/belum punya palet/);
  assert.equal(run("scripts/pick-look.mjs",file).status,0);
  const b=read(file);
  assert.ok(approved.includes(b.palette) && b.slug==="tas" && b.style!==7 && b.style!==9);
  assert.equal(read(path.join(base,"job","theme.json")).bg,palettes[b.palette].bg);
  assert.match(run("scripts/pick-look.mjs",file).stderr,/sudah diundi/);
  assert.equal(run("scripts/pick-look.mjs",file,"--reroll","--style","3","--palette","sage-ink").status,0);
  assert.equal(read(file).studioSource,"Style3PovOrganicStoryTemplate.tsx");
  assert.equal(read(path.join(base,"riwayat-tampilan.json")).length,2);
});
test("cutout check rejects pale rims and boxes, accepts clean and genuinely white products",t=>{
  const base=fs.mkdtempSync(path.join(os.tmpdir(),"tepi uji "));t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const png=(name,body,rim)=>{const f=path.join(base,name),S=300,p=Buffer.alloc(S*S*4);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const inside=x>=60&&x<240&&y>=60&&y<200,under=rim&&x>=60&&x<240&&y>=200&&y<225;if(inside||under)p.set([...(inside?body:rim),255],(y*S+x)*4);}
    const r=spawnSync("ffmpeg",["-v","error","-y","-f","rawvideo","-pix_fmt","rgba","-s","300x300","-i","-","-frames:v","1",f],{input:p});assert.equal(r.status,0,String(r.stderr));return f;};
  const clean=png("bersih.png",[90,40,20]),pale=png("pucat.png",[90,40,20],[225,224,220]),white=png("putih.png",[240,240,238]);
  assert.equal(inspect(clean).problem,null);assert.equal(inspect(white).problem,null);assert.match(inspect(pale).problem,/putih atau abu-abu/);
  const box=path.join(base,"kotak.png");spawnSync("ffmpeg",["-v","error","-y","-f","lavfi","-i","color=white:s=300x300","-frames:v","1",box]);assert.match(inspect(box).problem,/kotak/);
  assert.throws(()=>checkCutouts([clean,pale]),/pucat\.png[\s\S]*#00FF00/);assert.doesNotThrow(()=>checkCutouts([clean,white]));assert.doesNotThrow(()=>checkCutouts([pale],true));
});
test("studio builder stops on pale rims until cleaned or reviewed",t=>{
  const base=fs.mkdtempSync(path.join(os.tmpdir(),"studio uji "));t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const write=(f,v)=>{const x=path.join(base,f);fs.mkdirSync(path.dirname(x),{recursive:true});fs.writeFileSync(x,typeof v==="string"?v:JSON.stringify(v));};
  const brief={...read("examples/studio.json"),style:3,slug:"uji",studioSource:"Style3PovOrganicStoryTemplate.tsx",copyReviewed:true,palette:"oat-cherry",transcript:"tr.json",qa:"qa.json",extraAssets:[]},qa=read("examples/qa-buyer.json");delete qa.synthetic;
  const tr={fps:30,delay:8,totalFrames:450,scenes:qa.approvedText.slice(0,3).map((text,i)=>({text,id:"beat"+i,startFrame:i?150*i:8,endFrame:150*(i+1)-25}))};qa.approvedText=tr.scenes.map(s=>s.text);
  write("tr.json",tr);write("qa.json",qa);const src=fs.readFileSync("templates/"+brief.studioSource,"utf8");write(brief.studioSource,src);
  const S=200,shot=(f,rim)=>{const p=Buffer.alloc(S*S*4);for(let y=40;y<150;y++)for(let x=40;x<160;x++)p.set(y<130?[90,40,20,255]:rim?[225,224,220,255]:[0,0,0,60],(y*S+x)*4);const x=path.join(base,"public/uji/studio",f);fs.mkdirSync(path.dirname(x),{recursive:true});assert.equal(spawnSync("ffmpeg",["-v","error","-y","-f","rawvideo","-pix_fmt","rgba","-s","200x200","-i","-","-frames:v","1",x],{input:p}).status,0);};
  const files=[...new Set([...src.matchAll(/([\w.-]+\.(?:png|webp|jpe?g|mp3|wav))\b/g)].map(m=>m[1].replaceAll("product_slug","uji")))],pics=files.filter(f=>/\.png$/.test(f));assert.ok(pics.length);
  for(const f of files)if(/\.(mp3|wav)$/.test(f))write("public/uji/audio/"+f,"fixture");write("public/uji/audio/uji-vo.mp3","fixture");pics.forEach(f=>shot(f,false));shot(pics[0],true);
  let n=0;const build=o=>{write("brief.json",{...brief,...o});return spawnSync(process.execPath,["scripts/create-project.mjs",path.join(base,"brief.json"),path.join(base,"hasil"+n++)],{encoding:"utf8"});};
  let r=build({});assert.notEqual(r.status,0);assert.match(r.stderr,/Tepi foto belum bersih/);assert.ok(r.stderr.includes(pics[0]));r=build({cutoutReviewed:true});assert.equal(r.status,0,r.stderr);shot(pics[0],false);r=build({});assert.equal(r.status,0,r.stderr);
});
