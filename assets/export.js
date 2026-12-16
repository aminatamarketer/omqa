/* Local PDF generator, A4 paysage, two-column weekly planner, built-in Helvetica/WinAnsi. No CDN. */
function exportMenu(days,plan,labels,slots,notes,byId){
 const W=841.89,H=595.28, margin=27, gap=16, cw=(W-2*margin-gap)/2;
 const cp={'€':128,'’':146,'‘':145,'“':147,'”':148,'–':150,'—':151,'œ':156,'Œ':140,'…':133,'•':149};
 const win=s=>Array.from(String(s).normalize('NFC')).map(c=>cp[c]??(c.charCodeAt(0)<256&&c.charCodeAt(0)>=32?c.charCodeAt(0):63)).map(x=>x.toString(16).padStart(2,'0')).join('');
 const metrics=[[0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.355,0.556,0.556,0.889,0.667,0.191,0.333,0.333,0.389,0.584,0.278,0.333,0.278,0.278,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.278,0.278,0.584,0.584,0.584,0.556,1.015,0.667,0.667,0.722,0.722,0.667,0.611,0.778,0.722,0.278,0.5,0.667,0.556,0.833,0.722,0.778,0.667,0.778,0.722,0.667,0.611,0.722,0.667,0.944,0.667,0.667,0.611,0.278,0.278,0.278,0.469,0.556,0.333,0.556,0.556,0.5,0.556,0.556,0.278,0.556,0.556,0.222,0.222,0.5,0.222,0.833,0.556,0.556,0.556,0.556,0.333,0.5,0.278,0.556,0.5,0.722,0.5,0.5,0.5,0.334,0.26,0.334,0.584,0.761,0.556,0.761,0.222,0.556,0.333,1.0,0.556,0.556,0.333,1.0,0.667,0.333,1.0,0.761,0.611,0.761,0.761,0.222,0.222,0.333,0.333,0.35,0.556,1.0,0.333,1.0,0.5,0.333,0.944,0.761,0.5,0.667,0.278,0.333,0.556,0.556,0.556,0.556,0.26,0.556,0.333,0.737,0.37,0.556,0.584,0.333,0.737,0.333,0.4,0.584,0.333,0.333,0.333,0.556,0.537,0.278,0.333,0.333,0.365,0.556,0.834,0.834,0.834,0.611,0.667,0.667,0.667,0.667,0.667,0.667,1.0,0.722,0.667,0.667,0.667,0.667,0.278,0.278,0.278,0.278,0.722,0.722,0.778,0.778,0.778,0.778,0.778,0.584,0.778,0.722,0.722,0.722,0.722,0.667,0.667,0.611,0.556,0.556,0.556,0.556,0.556,0.556,0.889,0.5,0.556,0.556,0.556,0.556,0.278,0.278,0.278,0.278,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.584,0.611,0.556,0.556,0.556,0.556,0.5,0.556,0.5],[0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.278,0.333,0.474,0.556,0.556,0.889,0.722,0.238,0.333,0.333,0.389,0.584,0.278,0.333,0.278,0.278,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.556,0.333,0.333,0.584,0.584,0.584,0.611,0.975,0.722,0.722,0.722,0.722,0.667,0.611,0.778,0.722,0.278,0.556,0.722,0.611,0.833,0.722,0.778,0.667,0.778,0.722,0.667,0.611,0.722,0.667,0.944,0.667,0.667,0.611,0.333,0.278,0.333,0.584,0.556,0.333,0.556,0.611,0.556,0.611,0.556,0.333,0.611,0.611,0.278,0.278,0.556,0.278,0.889,0.611,0.611,0.611,0.611,0.389,0.556,0.333,0.611,0.556,0.778,0.556,0.556,0.5,0.389,0.28,0.389,0.584,0.761,0.556,0.761,0.278,0.556,0.5,1.0,0.556,0.556,0.333,1.0,0.667,0.333,1.0,0.761,0.611,0.761,0.761,0.278,0.278,0.5,0.5,0.35,0.556,1.0,0.333,1.0,0.556,0.333,0.944,0.761,0.5,0.667,0.278,0.333,0.556,0.556,0.556,0.556,0.28,0.556,0.333,0.737,0.37,0.556,0.584,0.333,0.737,0.333,0.4,0.584,0.333,0.333,0.333,0.611,0.556,0.278,0.333,0.333,0.365,0.556,0.834,0.834,0.834,0.611,0.722,0.722,0.722,0.722,0.722,0.722,1.0,0.722,0.667,0.667,0.667,0.667,0.278,0.278,0.278,0.278,0.722,0.722,0.778,0.778,0.778,0.778,0.778,0.584,0.778,0.722,0.722,0.722,0.722,0.667,0.667,0.611,0.556,0.556,0.556,0.556,0.556,0.556,0.889,0.556,0.556,0.556,0.556,0.556,0.278,0.278,0.278,0.278,0.611,0.611,0.611,0.611,0.611,0.611,0.611,0.584,0.611,0.611,0.611,0.611,0.611,0.556,0.611,0.556]];
 const width=(s,size,bold=false)=>{const hex=win(s);let sum=0;for(let i=0;i<hex.length;i+=2)sum+=metrics[bold?1:0][parseInt(hex.slice(i,i+2),16)];return sum*size};
 const wrap=(s,size,max,bold=false)=>{let lines=[],line='';for(let word of String(s).split(/\s+/)){if(!word)continue;if(width(word,size,bold)>max){if(line){lines.push(line);line=''};let part='';for(const c of word){if(width(part+c,size,bold)>max){lines.push(part);part=''}part+=c}line=part;continue}let next=line?line+' '+word:word;if(width(next,size,bold)>max){lines.push(line);line=word}else line=next}if(line)lines.push(line);return lines};
 // Fit to the actual available area using the same font metrics as the PDF.
 const fit=(value,maxW,maxH,start=13,min=9)=>{let size=start,lines=[],leading;for(;size>=min;size-=.5){leading=size*1.15;lines=wrap(value,size,maxW);if(lines.length*leading<=maxH)return {size,lines,leading}}size=min;leading=size*1.15;lines=wrap(value,size,maxW);const count=Math.max(1,Math.floor(maxH/leading));if(lines.length>count){lines=lines.slice(0,count);let last=lines[count-1];while(last&&width(last+'…',size)>maxW)last=last.slice(0,-1);lines[count-1]=last+'…'}return {size,lines,leading}};
 let content='';const rgb=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255).toFixed(4)).join(' ');
 const rect=(x,y,w,h,color)=>{content+=`${rgb(color)} rg ${x.toFixed(2)} ${(H-y-h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f\n`};
 const text=(s,x,y,size=10,bold=false,color='#000000')=>{content+=`${rgb(color)} rg BT /${bold?'F2':'F1'} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${(H-y).toFixed(2)} Tm <${win(s)}> Tj ET\n`};
 const date=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const fmt=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
 const line=(x1,y1,x2,y2,color='#BBBBBB',weight=.6)=>{content+=`${rgb(color)} RG ${weight} w ${x1.toFixed(2)} ${(H-y1).toFixed(2)} m ${x2.toFixed(2)} ${(H-y2).toFixed(2)} l S\n`};
 const rounded=(x,y,w,h,r,fill=null)=>{let k=.55228475;const pt=(a,b)=>`${a.toFixed(2)} ${(H-b).toFixed(2)}`;content+=`${fill?rgb(fill)+' rg ':''}0 0 0 RG .8 w ${pt(x+r,y)} m ${pt(x+w-r,y)} l ${pt(x+w-r+k*r,y)} ${pt(x+w,y+r-k*r)} ${pt(x+w,y+r)} c ${pt(x+w,y+h-r)} l ${pt(x+w,y+h-r+k*r)} ${pt(x+w-r+k*r,y+h)} ${pt(x+w-r,y+h)} c ${pt(x+r,y+h)} l ${pt(x+r-k*r,y+h)} ${pt(x,y+h-r+k*r)} ${pt(x,y+h-r)} c ${pt(x,y+r)} l ${pt(x,y+r-k*r)} ${pt(x+r-k*r,y)} ${pt(x+r,y)} c h ${fill?'f':'S'}\n`};
 const centered=(s,x,y,size,bold=false,color='#000000')=>text(s,x-width(s,size,bold)/2,y,size,bold,color);
 // Crossed spoon and fork, vector shapes (no external font or image).
 const cutlery=(x,y)=>{const P=(a,b)=>`${(x+a*.62).toFixed(2)} ${(H-y-b*.62).toFixed(2)}`;content+='0 0 0 rg 0 0 0 RG 1 J 1 j\n';
 content+=`${P(-4,-6)} m ${P(-12,-4)} ${P(-25,-16)} ${P(-24,-25)} c ${P(-23,-31)} ${P(-15,-29)} ${P(-8,-23)} c ${P(-2,-18)} ${P(0,-12)} ${P(-2,-8)} c ${P(23,20)} l ${P(26,25)} ${P(20,27)} ${P(16,22)} c h f\n`;
 content+=`5 w ${P(-23,24)} m ${P(5,-5)} l S 3 w ${P(5,-5)} m ${P(14,-13)} l S 1.5 w `;for(let i=0;i<4;i++){let d=i*3;content+=`${P(7+d,-8+d)} m ${P(24+d,-25+d)} l `}content+='S\n';};
 rect(0,0,W,H,'#F8F8EB');
 rect(0,0,W,5,'#ADBF15');
 cutlery(W/2-106,31);cutlery(W/2+106,31);
 centered('MENU',W/2,31,27,true);
 centered('D E  L A  S E M A I N E',W/2,47,13,true,'#536000');
 centered(`Du ${fmt(days[0])} au ${fmt(days[6])}`,W/2,63,11.5);
 const top=75,rowGap=7,ch=(H-top-35-3*rowGap)/4;
 const ordered=['matin','midi','soir'].filter(s=>slots.includes(s));
 const short={matin:'MATIN :',midi:'MIDI :',soir:'SOIR :'};
 days.forEach((d,i)=>{const x=margin+(i%2)*(cw+gap),y=top+Math.floor(i/2)*(ch+rowGap);
 rounded(x,y,cw,ch,11,'#FFFFFF');
 rounded(x+7,y+5,cw-14,19,6,'#ADBF15');
 centered(d.toLocaleDateString('fr-FR',{weekday:'long'}).toUpperCase()+' '+d.getDate(),x+cw/2,y+19,12.5,true);
 const bodyTop=y+27, row=(ch-33)/Math.max(ordered.length,1);
 ordered.forEach((s,j)=>{const ry=bodyTop+j*row,tx=x+76,max=cw-92;
 if(s==='soir')rounded(x+7,ry+1,cw-14,row-2,5,'#FBE2D0');
 const name=byId(plan[date(d)]?.[s])?.name||'';
 const f=fit(name,max,row-3,13,8);
 const baseline=ry+(row-f.lines.length*f.leading)/2+f.size*.83;
 const labelY=f.lines.length?baseline:ry+row/2+4;
 text(short[s]||labels[s],x+15,labelY,11,true);
 f.lines.forEach((l,k)=>text(l,tx,baseline+k*f.leading,f.size));
 if(!name)line(tx,ry+row/2+5,x+cw-16,ry+row/2+5,'#C9CABB',.6);
 if(j<ordered.length-1&&ordered[j+1]!=='soir')line(x+15,ry+row,x+cw-15,ry+row,'#D9DACF',.5);
 });});
 const nx=margin+cw+gap,ny=top+3*(ch+rowGap);rounded(nx,ny,cw,ch,11,'#F4A46D');
 centered('N O T E S',nx+cw/2,ny+20,13,true);
 const nf=fit(notes||'',cw-34,ch-36,12,9);
 nf.lines.forEach((l,i)=>text(l,nx+17,ny+35+i*nf.leading,nf.size));
 if(!nf.lines.length){for(let i=0;i<3;i++)line(nx+17,ny+45+i*26,nx+cw-17,ny+45+i*26,'#AB7654',.6);}
 line(margin,H-27,W-margin,H-27,'#ADBF15',1.2);
 text('On mange quoi aujourd’hui ?',margin,H-12,11,true,'#536000');
 const signature='Des idées de repas pour chaque jour.';text(signature,W-margin-width(signature,11),H-12,11,false,'#536000');
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 7 0 R >> >> /Contents 6 0 R >>`,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',`<< /Length ${content.length} >>\nstream\n${content}endstream`,'<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>'];
 let pdf='%PDF-1.4\n', offsets=[0];objects.forEach((o,i)=>{offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${o}\nendobj\n`});const xref=pdf.length;pdf+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
 const url=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));let a=document.createElement('a');a.href=url;a.download=`Menu-semaine-${date(days[0])}.pdf`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
