'use strict'
const artwork=t=>'/play/art/'+t.index+'.webp'
const repeatArt=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const vector=(s,w=48,h=48,cls='sprite')=>'<svg class="'+cls+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+s+'</svg>'
const stroke=(d,color='currentColor',w=2.4)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
const shape=(d,c='currentColor')=>'<path d="'+d+'" fill="'+c+'"/>'
const dotArt=(x,y,r,c='currentColor')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const moveArt=(x,y,s,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>'
const sq=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const gold='#ffd784',paper='#fff2cf',dark='#241e32',aqua='#8df2e3',rose='#ff856f',leaf='#95db89'
const eyes=dotArt(16,25,2.1,dark)+dotArt(32,25,2.1,dark)
const heartArt=shape('M24 43C-10 21 9 -3 24 13C39 -3 58 21 24 43',rose)+stroke('M11 19q0-5 5-6',paper,3)
const starArt=shape('M24 1Q26 21 45 24Q27 26 24 46Q21 27 3 24Q21 21 24 1',gold)
const catArt=shape('M5 6L17 14Q24 12 31 14L43 6L43 29Q39 44 24 43Q9 44 5 29Z','#ed8841')+shape('M8 12L15 17L9 21M40 12L33 17L39 21','#ffcbac')+shape('M18 14L21 20L22 14M25 14L27 20L30 14','#9e4428')+eyes+dotArt(20,33,5,paper)+dotArt(28,33,5,paper)+shape('M20 30H28L24 34Z',dark)+stroke('M13 31L3 28M13 34L2 36M35 31L46 28M35 34L46 36',paper,1.3)
const dogArt=dotArt(24,25,17,'#dd9b62')+shape('M20 10Q4 5 2 24Q7 34 14 21ZM28 10Q44 5 46 24Q41 34 34 21Z','#855139')+eyes+dotArt(24,33,8,paper)+sq(19,28,10,6,3,dark)+stroke('M24 34v3',dark)
const snowArt=repeatArt(6,i=>'<g transform="rotate('+i*60+' 24 24)">'+stroke('M24 24V3M18 7L24 13L30 7','#cbf5ff',2.6)+'</g>')
const teaArt=stroke('M34 20Q49 18 42 29Q38 33 32 31',paper,4)+shape('M5 17H37Q38 38 25 39H17Q6 38 5 17',paper)+stroke('M7 23H35M5 41H38','#72d5ff',3)+stroke('M17 13Q21 10 17 6M25 13Q29 9 25 4',paper,1.8)
const homeArt=shape('M8 21L24 7L40 21V42H8Z','#bf6842')+shape('M3 21L24 3L45 21L42 25L24 11L6 25Z',paper)+sq(13,25,9,10,1,gold)+sq(26,24,9,18,1,dark)+stroke('M5 42H43',paper,3)
const flameArt=shape('M24 44Q0 41 13 16L18 24Q27 15 21 3Q36 9 35 23L40 19Q46 40 24 44','#ff723c')+shape('M24 44Q12 38 24 22Q38 37 24 44',gold)
const bellArt=dotArt(24,39,5,'#ff9944')+shape('M4 36Q11 33 11 22Q11 8 24 8Q37 8 37 22Q37 33 44 36Z',gold)+stroke('M24 8V5M5 10L2 18M43 10L46 18M16 23Q16 16 21 14',paper,3)
const windowArt=()=>sq(7,4,34,40,2,'#432f3e')+sq(11,8,26,32,1,gold)+stroke('M24 7V42M9 21H40','#94563e',3)+stroke('M5 43H43',paper,3)
const pawArt=shape('M24 19Q4 32 12 40Q16 43 24 40Q34 43 37 39Q43 32 24 19',aqua)+[[8,19],[18,10],[30,10],[40,19]].map(([x,y])=>dotArt(x,y,5,aqua)).join('')
const boatArt=shape('M3 32H45L37 42H12Z','#f0a26d')+shape('M22 4V29H5Z',paper)+shape('M26 10L42 29H26Z',rose)+stroke('M23 3V33',paper)
const treeArt=shape('M23 3L10 21H16L5 33H12L4 42H43L35 33H42L31 21H36Z','#7dc88e')+dotArt(18,26,3,rose)+dotArt(30,34,3,gold)+moveArt(16,-2,starArt,.32)
const foxArt=shape('M4 6L20 14H28L44 6L40 31L24 44L8 31Z','#fb8545')+shape('M7 22L24 36L41 22L40 32L24 44L8 32Z',paper)+eyes+dotArt(24,37,3,dark)
const hedgeArt=shape('M3 35L1 21L8 23L9 11L15 15L20 6L25 12L34 7L32 16L40 14L39 29L44 36Z','#ae775d')+shape('M5 35Q20 11 32 22L46 33Q39 44 5 35',paper)+dotArt(30,27,2,dark)+dotArt(44,33,3,dark)
const leafArt=shape('M24 40L5 32L10 27L3 15L15 20L16 10L20 14L25 2L30 15L34 11L33 20L45 14L40 26L44 31Z','#ff9341')+stroke('M24 44L25 18M24 32L14 25M24 33L35 24',gold,2)
const tilesArt={'🐕':dogArt,'🐈':catArt,'☕':teaArt,'🔥':flameArt,'🐾':pawArt,'🏠':homeArt,'❄':snowArt,'🔔':bellArt,'🟨':windowArt(),'▪':windowArt().replace(gold,'#171c36').split(paper).join('#685c6c'),'✧':starArt,'✦':starArt,'♡':heartArt,'🎄':treeArt,'⛵':boatArt,'🦔':hedgeArt,'🦊':foxArt,'🪨':shape('M2 36L12 12L27 6L43 22L46 39Z','#958e98')+shape('M2 36L12 12L27 6L17 26Z',paper),'🌿':leafArt.replace('#ff9341',leaf),'⚪':dotArt(24,24,15,paper),'🟡':dotArt(24,24,15,gold),'☀':dotArt(24,24,10,gold)+repeatArt(8,i=>'<g transform="rotate('+i*45+' 24 24)">'+stroke('M24 4V8',gold,3)+'</g>'),'⌂':homeArt,'🧔':dotArt(24,25,16,'#ffcea8')+shape('M7 23Q8 44 24 46Q40 44 41 23Q24 38 7 23','#997354')+sq(7,6,34,14,7,'#719576')+eyes,'☾':shape('M31 4Q6 26 41 36A20 20 0 1 1 31 4',gold),'🏮':sq(11,10,26,30,7,'#ff694c')+stroke('M16 7H32M16 42H32M24 9V2',gold,4),'🍂':leafArt}
Object.assign(tilesArt,{
 '✧':starArt,
 '◉':dotArt(24,24,17,'#94d4ff')+dotArt(24,24,12,'#31577f')+dotArt(24,24,7,paper)+dotArt(20,21,3,'white'),
 '◇':shape('M24 2L43 24L24 46L5 24Z',aqua)+shape('M24 2L32 24L24 46L43 24Z','#2e9fa8')+stroke('M7 24H41M24 4L16 24L24 44',paper,1.8),
 '△':shape('M24 5L44 41H4Z',leaf)+stroke('M19 30L24 21L29 30Z','#336653',3),
 '♢':shape('M24 3Q36 11 41 6V22Q40 36 24 45Q8 36 7 22V6Q12 11 24 3Z','#bba7ff')+stroke('M24 12V34M14 21H34','#523e78',4),
 '◈':shape('M24 2L44 24L24 46L4 24Z','#ab97ed')+dotArt(24,24,7,'#46345e'),
 '★':shape('M24 2L31 16L46 19L35 29L38 44L24 37L10 44L13 29L2 19L17 16Z',gold)
})
const glassArt={...tilesArt,'✧':snowArt}
const pipeShape={'└':'M24 0V24H48','┌':'M48 24H24V48','┐':'M0 24H24V48','┘':'M0 24H24V0','│':'M24 0V48','─':'M0 24H48'}
function dressKey(b,v,n,grid,i){
 if(v==null)return
 let k=(n===62?glassArt:tilesArt)[v]
 if(n===4&&pipeShape[v])k=stroke(pipeShape[v],'#337f92',17)+stroke(pipeShape[v],aqua,9)+stroke(pipeShape[v],'white',1)
 if(n===57&&['╲','╱'].includes(v)){let d=v==='╲'?'M6 6L42 42':'M6 42L42 6';k=stroke(d,'#669bbc',9)+stroke(d,paper,3)}
 if(n===31&&v==='│')k=i===2?stroke('M24 35Q23 14 9 10M24 35Q25 14 39 10',gold,2)+dotArt(24,35,10,gold)+sq(19,38,10,10,2,gold):sq(19,0,10,i===22?33:48,5,gold)+sq(19,10,10,9,3,'#cc7641')
 if(n===31&&v==='◆')k=shape('M24 2L45 24L24 46L3 24Z',i%5<2?aqua:gold)+dotArt(24,24,6,dark)
 if(n===47&&v==='✣')k=dotArt(14,18,10,'#caffe5b0')+dotArt(34,18,10,'#caffe5b0')+sq(19,11,10,27,5,gold)+stroke('M20 23H28M20 30H28',dark,3)
 if(n===14&&v==='×')k=treeArt.split(gold).join('#598875').split(rose).join('#598875')
 if(k){b.innerHTML='<span class="sr">'+v+'</span>'+vector(k);b.dataset.draw='1'}
 if(grid)b.dataset.cell=v
}
function frameArt(n,s,m,note){
 const nums=(String(s).match(/-?\d+/g)||[]).map(Number),[a,b,c,d]=nums
 const fig=x=>vector(x,320,100,'drawing')
 const title=(x,y,v,color=paper,size=16)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="middle" font-weight="750">'+v+'</text>'
 const dial=(x,v)=>dotArt(x,40,36,'#131d30')+dotArt(x,40,33,'#fce5b5')+repeatArt(12,i=>dotArt(x+28*Math.cos(i*Math.PI/6),40+28*Math.sin(i*Math.PI/6),1.6,dark))+stroke('M'+x+' 40v-21M'+x+' 40l'+(17*Math.sin(v*Math.PI/6))+' '+(-17*Math.cos(v*Math.PI/6)),dark,3)+dotArt(x,40,3,rose)+title(x,96,v+':00')
 const line=(v,max,col)=>sq(14,32,292,15,7,'#171c29')+sq(14,32,292*Math.max(0,Math.min(1,v/max)),15,7,col)
 const steps=(v,count)=>repeatArt(count,i=>sq(160-count*10+i*20,13,16,7,3,i<v?'var(--ink)':'#ffffff41'))
 const label=v=>'<span class="caption">'+v+'</span>'
 const film=(v)=>'<span class="film">'+v+'</span>'
 const icons=v=>String(v).replace(/🐕|🧔|🐈|☕|🦊|🦔|🌿|🪨|⛵|🏮|❄|🔥|🎄|☀|☾|◈|♡|⚪|🟡|✧|⌂/gu,k=>vector(tilesArt[k]))
 switch(n){
 case 1:return fig('<ellipse cx="160" cy="50" rx="40" ry="48" stroke="'+gold+'" stroke-width="4" fill="#141d31"/>'+stroke('M133 34l13-16m-13 30 22-28',aqua,1)+title(160,60,a,paper,30)+repeatArt(3,i=>dotArt(100-16*i,50,5,i<Number(note.split(' ')[1]||0)?gold:'#846e60')))
 case 2:return fig(dial(78,a)+dial(242,c)+stroke('M122 40Q160 81 198 40',gold)+moveArt(144,44,heartArt,.65))
 case 3:return s
 case 4:return '<div class="river">'+vector(shape('M24 2C19 13 8 24 8 31A16 16 0 0 0 40 31Q40 24 24 2',aqua))+'<span>↘</span>'+vector(heartArt)+'</div>'
 case 5:return fig(repeatArt(7,i=>moveArt(7+i*44,18,sq(0,0,39,51,5,i+1===a?paper:'#191c2bd9')+sq(0,0,39,13,4,i+1<a?'#a16a62':rose)+title(19,38,i+1,i+1===a?dark:paper)))+title(160,94,s))
 case 6:return fig(repeatArt(7,i=>moveArt(i*45+4,33,Array.from(s)[i]==='⛵'?boatArt:stroke('M2 32q10-8 20 0t20 0',i===0||i===6?rose:aqua),.9)+title(i*45+24,94,i+1))+shape('M0 21H40V76H0ZM280 21H320V76H280Z','#ff664422'))
 case 7:return '<div class="letter">'+s+'</div>'
 case 8:return '<div class="dream">'+icons(s)+'</div>'
 case 9:return '<div class="lyric">'+s+'</div>'
 case 10:return s.replace(/<text x="([^"]+)" y="([^"]+)"[^>]*>🍂<\/text>/,(_,x,y)=>moveArt(+x,+y-22,leafArt,.56)).replace(/<rect x="([^"]+)" y="98"[^>]+\/>/,(_,x)=>moveArt(+x,91,shape('M0 0H50L43 22H7Z','#bf6437')+stroke('M0 2H50M6 9H44M9 16H41',gold,3)))
 case 11:return label(icons(s))
 case 12:return '<span class="bubble">'+s+'</span>'
 case 13:return '<div class="evidence">'+s+'</div>'
 case 14:return ''
 case 15:return s.replace('<circle','<g opacity=".55">'+repeatArt(5,i=>'<ellipse cx="160" cy="95" rx="'+(40+i*22)+'" ry="'+(4+i*3)+'" stroke="#bafcff" fill="none"/>')+'</g><circle')
 case 16:return '<div class="hunters">'+icons(s.replace(/<span.*?<\/span>/,'<i class="azure">'+vector(catArt.split('#ed8841').join('#579df7'))+'Синий кот</i>'))+'</div>'
 case 17:return '<div class="ticket">'+s+'</div>'
 case 19:return s.split('#b2c3d74a').join('#bedbff66')
 case 20:return '<span class="cutout">'+s+'</span>'
 case 21:return s.replace(/<circle cx="160" cy="([^"]+)"[^>]*\/>/,(_,y)=>moveArt(145,+y-18,heartArt+stroke('M15 38L20 49H28L33 38',gold,2)+sq(19,48,11,7,1,gold),.64))
 case 22:return s.replace(/<circle cx="([^"]+)" cy="104"[^>]*\/>/,(_,x)=>moveArt(+x-14,85,shape('M14 0L28 29L14 23L0 29Z',gold)))
 case 23:return fig(line(180-a,180,a<0?rose:gold)+title(160,82,s))
 case 24:case 47:return s.split('✣').join(vector(dotArt(15,18,10,aqua)+dotArt(33,18,10,aqua)+sq(19,10,10,28,5,gold))).split('⚪').join(vector(tilesArt['⚪'])).split('🟡').join(vector(tilesArt['🟡'])).split('♡').join(vector(heartArt))
 case 25:return fig(repeatArt(a,i=>moveArt(128+(i-(a-1)/2)*29,11,flameArt,1.3))+title(160,96,s.replace('🔥','Огонь')))
 case 26:return s
 case 27:return s.replace('<path','<path d="M140 0V116M180 0V116" stroke="#98d9ff70" stroke-width="2"/><path')
 case 28:return '<span class="drum">'+s+'</span>'
 case 29:return s.split('r="11"').join('r="11" stroke="#fff" stroke-width="1"')
 case 30:return '<span class="stone">'+s+'</span>'
 case 31:return ''
 case 32:return '<div class="'+(s==='Ах!'?'burst':'whisper')+'">'+s+'</div>'
 case 33:return film(s)
 case 34:return '<div class="trail">'+icons(s)+'</div>'
 case 35:return '<div class="ticket">'+s+'</div>'
 case 36:return '<div class="reels">'+s.split(' · ').map(x=>'<b>'+x+'</b>').join('')+'</div>'
 case 37:return label(vector(bellArt)+s.replace('⏰',''))
 case 39:return fig(line(a,10,aqua)+moveArt(0,41,line(b,6,'#ef8bfe'))+title(82,25,'Силы · '+a)+title(237,66,'Яд · '+b))
 case 40:return '<div class="dance">'+s.split(' ').map(x=>'<b'+(x==='·'?' class="faded"':'')+'>'+x+'</b>').join('')+'</div>'
 case 41:return '<div class="stones">'+s.split(' ').map((x,i)=>'<b style="--lift:'+Math.round(Math.sin(i*.94)*14)+'px" class="'+(x.includes('[')?'here':'')+'">'+x.replace(/[\[\]]/g,'')+'</b>').join('')+'</div>'
 case 42:return fig([[a,5,65],[c,3,205]].map(([v,h,x])=>moveArt(x,78-13*h,stroke('M0 0v'+13*h+'h52v-'+13*h,gold,4)+sq(3,13*(h-v),46,v*13,1,'#da596d')+repeatArt(h,i=>stroke('M2 '+i*13+'h9',paper,1))+title(26,h*13+19,v+' / '+h))).join(''))
 case 43:return s.replace('</svg>',repeatArt(29,i=>stroke('M'+(20+i*10)+' 42v'+(i%5===0?-14:-6),paper,1.5))+'</svg>')
 case 44:return fig([a,b,c].map((v,i)=>moveArt(0,i*29,repeatArt(7,j=>dotArt(82+26*j,19,8,j<v?[gold,rose,aqua][i]:'#373640'))+title(42,25,v))).join(''))
 case 45:return '<div class="trail">'+icons(s)+'</div>'
 case 46:return '<span class="cloud">'+s+'</span>'
 case 48:return ''
 case 49:return s.replace('stroke="#fd9159"','stroke="#ffb258"').replace('<circle','<circle class="ember"')
 case 50:return s
 case 51:return '<div class="chase">'+icons(s).replace(/[←→↑↓]/gu,x=>'<b class="direction">'+x+'</b>')+'</div>'
 case 52:return fig([a,b].map((v,i)=>'<g transform="translate(160 66) scale('+(i?1:-1)+' 1)">'+repeatArt(v,j=>'<g transform="rotate('+(-j*9)+' 0 0)">'+shape('M5 0Q41 -34 75 -12Q63 7 5 0',j%2?gold:paper)+'</g>')+'</g>'+title(i?206:114,94,v)).join('')+dotArt(160,65,10,gold))
 case 53:return label(icons(s))
 case 54:return '<div class="steel">'+s+'</div>'
 case 55:return '<div class="ticket">'+s+'</div>'
 case 56:return s.replace('</svg>',stroke('M160 9V115','#ffffff66',1)+'</svg>')
 case 57:return ''
 case 58:return s.replace('<rect',moveArt(0,31,windowArt(),1.15)+moveArt(264,31,windowArt(),1.15)+'<rect')
 case 59:return '<span class="bubble">'+s+'</span>'
 case 60:return fig([[a,rose,0],[b,aqua,43]].map(([v,col,y],i)=>moveArt(0,y,title(43,32,i?'Он':'Она')+repeatArt(5,j=>dotArt(92+j*37,26,12,j<v?col:'#ffffff3d'))+title(282,32,v))).join(''))
 case 62:return label(String(s).replace(/[◉◇△✦☾♢♡✧❄☀]/gu,k=>vector(glassArt[k])))
 default:return s
 }
}
function maskJewel(i){
 const tint=['#ffde87','#c1efff','#fbb9cf','#d8ffd9'][i%4]
 return '<g stroke="'+tint+'" stroke-width="2" fill="none">'+stroke('M11 23Q30 18 45 34L50 22L55 34Q70 18 89 23M21 54Q31 54 40 65M79 54Q69 54 60 65','#a78246',2)+shape('M50 30L55 39L50 48L45 39Z','#936135')+repeatArt(5,j=>dotArt(33+j*8,15+Math.min(j,4-j)*3,2,tint))+'</g>'
}
function enrichButtons(keys){
 for(const b of keys.children){
  const u=b.textContent,i=['↑','→','↓','←'].indexOf(u)
  if(i>=0&&!keys.classList.contains('tiles')){
   b.dataset.arrow=i;b.innerHTML='<span class="sr">'+u+'</span>'+vector('<g transform="rotate('+90*i+' 24 24)">'+stroke('M24 41V7M8 23L24 7L40 23','var(--ink)',4)+'</g>')
  }
  if(u.startsWith('✓'))b.classList.add('pinned')
 }
}
