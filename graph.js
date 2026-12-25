'use strict'
const {zh:ZH,en:EN}=window.profileContent
let locale=new URLSearchParams(location.search).get('lang')
if (!locale) {try{locale=localStorage.getItem('hp_lang')}catch{}}
let english=locale==='en'
let D=english?EN:ZH,R=D.research.spotlight,T=D.research.thesis,Q=D.quant.strategies,P=D.projects.items
const N='#16284c',C='#c23652',G='#1d8f82'
function link(url,label){return '<a target="_blank" href="'+url+'">'+label+'</a>　'}
const graphRpaLink=()=>link('https://app.yxliu.group/BCP-GraphRPA/','BCP-GraphRPA ↗')
function entry(a){return '<h3>'+a.title+'</h3><p>'+(a.venue||a.sub||a.date||'')+'　'+(a.status||a.badge||'')+'</p><p>'+(a.summary||a.desc||'')+'</p>'+(a===R?link('https://arxiv.org/abs/2610.20374','arXiv ↗')+graphRpaLink()+'<details><summary>论文摘要</summary><p>'+a.abstract+'</p></details>':'')+(a.link?link(a.link.url,a.link.label):'')+(a.figures||[]).map(f=>'<img src="'+f.src+'" alt="'+f.alt+'"><p>'+f.cap+'</p>').join('')}

const c=document.querySelector('canvas'),g=c.getContext('2d'),{sin,cos,PI,hypot}=Math
let seed=54,rand=()=> (seed=seed*16807%2147483647)/2147483647,pts=[],edges=[],anchors=[],m=0
function add(x,y,z,color,r=1){pts.push({x,y,z,color,r});return pts.length-1}
let mx=0,my=0,pan=0,tilt=0
const noise=()=>rand()+rand()+rand()+rand()-2
function connect(i,j){if(i!==j)edges.push([i,j])}
function cluster(x,y,z,color,n,spread,topic){
 let root=add(x,y,z,color,5);anchors.push([topic,root])
 for(let j=0;j<n;j++){
 let k=add(x+noise()*spread,y+noise()*spread*.78,z+noise()*spread*1.45,color,.6+rand()**3*2.4),p=pts[k]
 let near=[];for(let q=root;q<k;q++){let a=pts[q];near.push([(p.x-a.x)**2+(p.y-a.y)**2+(p.z-a.z)**2,q])}
 near.sort((a,b)=>a[0]-b[0]);for(let q=0;q<Math.min(near.length,2+(j%3===0));q++)connect(near[q][1],k)
 }
 // Reposition the entire cluster in 3D for portrait screens, including its hub.
 const [px,py]=[[0,-414],[222,-306],[234,282],[110,411],[-228,291],[-115,397],[-222,-302]][anchors.length-1]
 for(let n=root;n<pts.length;n++){
   const p=pts[n]
   p.portraitX=px-(p.y-y)*.86
   p.portraitY=py+(p.x-x)*.82
 }
 return root
}
if(!m){
 let hubs=[[-425,-115,55,C,1],[-195,-262,-95,C,2],[165,-246,20,N,3],[410,-111,48,G,4],[352,179,-30,G,6],[55,260,70,N,0],[-305,213,24,N,7]]
 hubs.forEach(([x,y,z,col,id])=>cluster(x,y,z,col,148,128,id))
 for(let i=0;i<hubs.length;i++){let a=anchors[i][1],b=anchors[(i+1)%hubs.length][1];for(let j=0;j<9;j++)connect(a+Math.floor(rand()*145),b+Math.floor(rand()*145))}
}
let w,h,mobile,t=0,last=0,yaw=0,pitch=0,zoom=1,tx=0,ty=0,tz=1,idx=-1,u=0,dest=-1,stage=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
const reduced=!playing
function reset(){tx=ty=0;tz=1}
function toggle(){pause.textContent=playing?tr('Ⅱ 暂停','Ⅱ Pause'):tr('▷ 播放','▷ Play')}
pause.onclick=()=>{playing=!playing;toggle()}
function resize(){w=innerWidth;h=innerHeight;mobile=w<760&&h>w;let d=Math.min(devicePixelRatio,mobile?1.55:1.25,Math.max(.78,Math.sqrt(1500000/(w*h))));c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';g.setTransform(d,0,0,d,0,0)}
onresize=resize;resize()
let drag
c.onpointerdown=e=>{drag=[e.clientX,e.clientY,tx,ty];c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag){tx=drag[2]+(e.clientX-drag[0])*.005;ty=drag[3]+(e.clientY-drag[1])*.005}}
c.onpointerup=c.onpointercancel=()=>drag=null
c.onwheel=e=>{e.preventDefault();tz=Math.min(2,Math.max(.62,tz*Math.exp(-e.deltaY*.001)))}
const tutorial={"slug": "math-00-linear-algebra-roadmap", "code": "M01 · 导览", "topic": "mathematics", "title": "线性代数三书并行路线：直觉、算子与应用的统一视角", "title_en": "A Three-Book Linear Algebra Roadmap: Intuition, Operators, and Applications", "summary": "以 Gilbert Strang 建几何与矩阵分解直觉，以 Sheldon Axler 补抽象算子与无行列式证明，以 David Lay 补工程与统计应用，搭建贯穿后续 ML、物理场论与量化建模的共同骨架。", "summary_en": "Combining Strang's geometric intuition, Axler's coordinate-free operator rigor, and Lay's statistical/engineering applications into a unified foundation.", "sources": ["Strang 5e", "Axler 4e", "Lay 6e"], "tags": ["线性代数", "路线图", "SVD", "谱定理"], "featured": true, "date": "2026-12-15", "updated_at": "2026-12-15", "version": 1},tutorialBody="<h2>为什么同时并行读三本线性代数？</h2>\n<p>单一教材往往只强调一个维度：偏计算的书容易让人迷失在消元技巧里，偏公理化的书又容易在初学阶段缺乏几何抓手。本系列教程将三本经典教材编织成同一条知识主线：</p>\n<ul>\n<li><strong>Gilbert Strang《线性代数》第 5 版</strong>（主线）：通过<strong>列图像、四个基本子空间与矩阵分解</strong>（A = LU, QR, SΛ S⁻¹, QΛ Qᵀ, UΣ Vᵀ）建立最直接的几何直觉。</li>\n<li><strong>Sheldon Axler <em>Linear Algebra Done Right</em> 第 4 版</strong>（严谨对照）：脱离具体坐标与行列式，从<strong>线性映射、不变子空间与自伴算子</strong>出发，看清定理为何成立。</li>\n<li><strong>David C. Lay <em>Linear Algebra and Its Applications</em> 第 6 版</strong>（应用补充）：补充最小二乘回归、主成分分析（PCA）、马尔可夫链与约束二次型优化等工程与统计例题。</li>\n</ul>\n<h2>核心知识图谱</h2>\n<p>整套主线由 6 个递进模块组成，每完成一个专题都会沉淀为本目录下的独立教程：</p>\n<table>\n<thead>\n<tr>\n<th>模块</th>\n<th>核心对象</th>\n<th>核心公式 / 结论</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>一、向量与线性组合</td>\n<td>列图像、点积与范数</td>\n<td>Ax = x₁ a₁ + ⋯ + xₙ aₙ，‖v · w‖ ≤ ‖v‖‖w‖</td>\n</tr>\n<tr>\n<td>二、消元与矩阵代数</td>\n<td>初等矩阵、LU 分解与可逆性</td>\n<td>PA = LU</td>\n</tr>\n<tr>\n<td>三、四大基本子空间</td>\n<td>C(A), N(A), C(Aᵀ), N(Aᵀ)</td>\n<td>dim C(A) + dim N(A) = n</td>\n</tr>\n<tr>\n<td>四、正交性与最小二乘</td>\n<td>投影矩阵与 Gram–Schmidt</td>\n<td>Aᵀ A x̂ = Aᵀ b，A = QR</td>\n</tr>\n<tr>\n<td>五、特征谱与正定性</td>\n<td>对角化、实对称谱定理与二次型</td>\n<td>A = QΛ Qᵀ，xᵀ A x &gt; 0</td>\n</tr>\n<tr>\n<td>六、SVD 与数值/统计桥接</td>\n<td>奇异值分解、条件数与协方差</td>\n<td>A = UΣ Vᵀ，κ(A) = σ_{\\max}/σ_{\\min}</td>\n</tr>\n</tbody>\n</table>\n<h2>从一页公式看“三书对照”的价值</h2>\n<p>以<strong>正交投影与最小二乘</strong>为例：</p>\n<p>Aᵀ(b - Ax̂) = 0   ⇔   Aᵀ A x̂ = Aᵀ b</p>\n<blockquote>\n<p>Strang 用“误差向量 e = b - Ax̂ 必垂直于列空间 C(A)”给出几何直观；Axler 在内积空间中证明“到有限维子空间的最佳逼近唯一且正交”；Lay 则立刻把它接到线性回归与数据拟合误差上。</p>\n</blockquote>\n<p>本目录中的每篇后续教程都将沿着这套结构持续更新，既保留数学推导的清晰骨架，也明确标注原始教材出处。</p>"
const lessonEN=`<h2>Why read three linear algebra books together?</h2>
<p>Many textbooks favor either computation or abstract proofs. This reading plan connects three perspectives on the same problems.</p>
<ul><li><strong>Gilbert Strang, Introduction to Linear Algebra, 5th ed.</strong> Start with the column picture, the four fundamental subspaces and matrix factorizations to build geometric intuition.</li>
<li><strong>Sheldon Axler, Linear Algebra Done Right, 4th ed.</strong> Study linear maps, invariant subspaces and self-adjoint operators without relying on determinants.</li>
<li><strong>David C. Lay, Linear Algebra and Its Applications, 5th ed.</strong> Apply the ideas to regression, PCA, Markov chains and constrained quadratic optimization.</li></ul>
<h2>Six modules</h2><table><tr><th>Topic</th><th>Tools</th><th>Key identity</th></tr>
<tr><td>Vectors and linear combinations</td><td>Columns, dot products, norms</td><td>Ax = x₁a₁ + ⋯ + xₙaₙ</td></tr>
<tr><td>Elimination</td><td>Elementary matrices, LU and invertibility</td><td>PA = LU</td></tr>
<tr><td>Four fundamental subspaces</td><td>Column and null spaces of A and Aᵀ</td><td>dim C(A) + dim N(A) = n</td></tr>
<tr><td>Orthogonality and least squares</td><td>Projection, Gram–Schmidt</td><td>AᵀAx̂ = Aᵀb, A = QR</td></tr>
<tr><td>Eigenvalues and positive definiteness</td><td>Symmetric matrices and diagonalization</td><td>A = QΛQᵀ</td></tr>
<tr><td>Singular values</td><td>Conditioning and covariance</td><td>A = UΣVᵀ, κ(A) = σmax / σmin</td></tr></table>
<h2>Three ways to read one equation</h2><p>Aᵀ(b − Ax̂) = 0 ⇔ AᵀAx̂ = Aᵀb</p><p>Strang explains the geometry. The residual must be perpendicular to the column space of A. Axler proves that a finite-dimensional subspace admits a unique best approximation by orthogonal projection. Lay applies the same principle to regression and fitting errors.</p>`
function englishGroups(){return {
 1:['Research','Polymer physics',[['GNN · RPA',R],['PINN · SCFT',T]]],
 2:['Tutorials','Research notes',[['Message passing',{title:'How far can a GNN see?',desc:'Start at one node and follow the flow of information across edges, one layer at a time.'}],['Linear algebra',{...tutorial,code:'M01 · Roadmap',title:tutorial.title_en,summary:tutorial.summary_en}]]],
 3:['Education','Fudan University',D.education.items.map((a,i)=>[i?'B.Eng.':'M.S.',a])],
 4:['Quant','Quantitative research',[['Gaowei',Q[0]],['Lianghan',Q[1]]]],
 6:['Honors','Awards',D.projects.honors.map((a,i)=>[i?'Modeling':'GPU challenge',a])],
 0:['Profile','Biography',[['About me',{title:'Xiyue Zhang',desc:D.bio}],['Contact',{title:'Department of Macromolecular Science, Fudan University',desc:'25210440034@m.fudan.edu.cn'}]]],
 7:['Projects','Engineering',P.map((a,i)=>[['GPU kernels','Energy','Factors','DanXi'][i],a])]
}}
const tr=(zh,en)=>english?en:zh
function localize(html){
 if(!english)return html
 const dict={'官方报道':'Report','进入教程':'Open tutorial','查看详情':'View details','GNN 演示':'GNN demo','论文摘要':'Abstract','← 返回':'← Back to ','星云主页':'Home','下一层':'Next layer','输入 · 起始节点':'Input · Starting node','以一个节点为起点，青色表示信息已经能到达的邻居。这里展示五层消息传递的感受野，未运行论文模型。':'Teal nodes show how far information from the starting node can reach. This five-layer illustration does not run the trained model.'}
 return html.replace(/官方报道|进入教程|查看详情|GNN 演示|论文摘要|← 返回|星云主页|下一层|输入 · 起始节点|以一个节点为起点[^<]+/g,x=>dict[x]||x)
}
function labels(){
 const lang=english?'en':'zh'
 document.documentElement.lang=lang;document.title=D.pageTitle
 language.textContent=tr('EN','中文')
 original.textContent=tr('经典主页 ↗','Classic ↗')
 document.getElementById('demos').href='demos.html?lang='+lang
 original.href='classic.html?lang='+lang
 back.textContent=tr('← 返回','← Back')
 Array.from(menu.children).forEach((b,i)=>b.textContent=tr(['研究','量化','项目','教程'][i],['Research','Quant','Projects','Tutorials'][i]))
 intro.querySelector('h2').textContent=tr('张曦月','Fudan University')
 intro.querySelector('p').textContent=tr('复旦大学 · 高分子凝聚态物理硕士在读','M.S. student in Polymer Condensed Matter Physics')
 intro.querySelector('small').textContent=tr('图神经网络　 /　 统计场论　 /　 量化研究','Graph learning   /   Field theory   /   Quant research')
 contact.children[0].href='cv.html?lang='+lang
 contact.children[0].textContent=tr('学术简历 ↗','CV ↗');contact.children[2].textContent=tr('邮箱 ↗','Email ↗')
 document.querySelector('footer span').textContent=tr('拖动旋转　 /　 点击节点展开','Drag to rotate   /   Select a node')
 pause.nextElementSibling.textContent=tr('↺ 全景','↺ Reset')
 zoomBox.querySelector('button').textContent=tr('关闭 ×','Close ×')
 for(let [i,j] of anchors)pts[j].el.firstChild.textContent=groups[i][0]
 toggle()
}
function changeLanguage(){
 english=!english
 let url=new URL(location.href);url.searchParams.set('lang',english?'en':'zh')
 try{localStorage.setItem("hp_lang",english?"en":"zh")}catch{};try{history.replaceState(null,'',url)}catch{}
 D=english?EN:ZH;R=D.research.spotlight;T=D.research.thesis;Q=D.quant.strategies;P=D.projects.items
 groups=graphNotes();labels()
 if(!reader.hidden){const pos=reader.scrollTop,old=content.offsetTop;render(true);reader.scrollTop=pos+(pos>=old?content.offsetTop-old:0)}
 else if(group>=0){let pos=side.scrollTop;showPanel(true);side.scrollTop=pos}
 dirty=true
}

function getGroups(){if(english)return englishGroups();return {
 1:['学术研究','Research',[['GNN · RPA',R],['PINN · SCFT',T]]],
 2:['研究教程','Tutorials',[['消息传递',{title:'图神经网络的感受野',desc:'从单个节点出发，逐层观察信息怎样沿着边传递。'}],['线性代数',tutorial]]],
 3:['教育经历','Education',D.education.items.map((a,i)=>[i?'工学学士':'理学硕士',a])],
 4:['量化研究','Quantitative research',[['高维基金',Q[0]],['量函科技',Q[1]]]],
 6:['荣誉奖项','Honors',D.projects.honors.map((a,i)=>[i?'数学建模':'壁仞飞翔杯',a])],
 0:['个人简介','Biography',[['关于我',{title:'张曦月 · Xiyue Zhang',desc:D.bio}],['联系方式',{title:'复旦大学 · 高分子科学系',desc:'25210440034@m.fudan.edu.cn'}]]],
 7:['工程项目','Engineering',P.map((a,i)=>[['GPU 算子','用电预测','符号因子','旦挞'][i],a])]
}
}
let catalog=null
function graphNotes(){
 const result=getGroups()
 if(!catalog)return result
 const lessons=result[2][2]
 const notes=catalog.tutorials.filter(item=>item.slug!==tutorial.slug).map(item=>{
   const category=catalog.categories.find(c=>c.id===item.topic)
   const label=category?(english?category.title_en:category.title):item.topic
   return [label,{...item,title:english?(item.title_en||item.title):item.title,summary:english?(item.summary_en||item.summary):item.summary,readerUrl:'tutorial.html?slug='+encodeURIComponent(item.slug)+'&lang='+(english?'en':'zh')}]
 })
 lessons.splice(1,0,...notes)
 return result
}
let groups=graphNotes()
let savedTop=0,group=-1,leaf=0,focus=0,activeHub=0,readKey='',chart=0
const order=[1,3,4,7,6,2,0]
function pageState(g=group,l=leaf,read=false){return 'graph'+(g<0?'':'/'+g+'/'+l+(read?'/read':''))}
function jump(key){if(location.hash.slice(1)===key)route();else location.hash=key}
function home(){reset();jump('graph')}

function firstLeaf(i){return i===4?1:0}
function openGroup(i,j=firstLeaf(i)){jump(pageState(i,j))}
function dive(i,j){savedTop=side.scrollTop;jump(pageState(i,j,true))}
function exitRead(){jump(pageState())}
function go(i){if(i===2)dive(2,0);else openGroup(i)}
function figure(i,j,n){chart=n;
 let a=groups[i][2][j][1],f=a.figures[n]
 return '<div class="fig">'+(a.figures.length>1?a.figures.map((b,k)=>'<button class="tab '+(k===n?'selected':'')+'" onclick="this.closest(\'.fig\').outerHTML=figure('+[i,j,k]+')">'+b.tab+'</button>').join(''):'')+'<img src="'+f.src+'" alt="'+f.alt+'"><small>'+f.cap+'</small></div>'
}
let studyId=''
function preview(i,j){
 let [name,a]=groups[i][2][j]
 let meta=[a.venue||a.sub||a.date||a.tag||a.code,a.status||a.badge].filter(Boolean).join(' · ')
 if(a.studies)return '<small>'+meta+'</small>'+window.strategyCards(a,english?'en':'zh')
 let html='<small>'+meta+'</small><h3>'+a.title+'</h3>'
 if(a===R)html+="<p>"+a.authorsHtml+"</p>";if(a.figures)html+=figure(i,j,chart)
 html+='<p>'+(a.desc||a.summary||'')+'</p>'
 if(i===4)html+='<small>'+ (a.disclaimer||D.quant.disclaimer) +'</small><br>'
 if(i===0)html+=contact.outerHTML.replace('id="contact"','class="row"')
 if(a.url)html+=link(a.url,'官方报道 ↗')
 if(a.link)html+=link(a.link.url,a.link.label)
 if(a===R)html+=link('https://arxiv.org/abs/2610.20374','arXiv ↗')+graphRpaLink()
 if(a.readerUrl)html+='<a class="paper" href="'+a.readerUrl+'">'+tr('进入教程','Open tutorial')+' →</a>'
 else if([1,2,4,7].includes(i))html+='<button class="paper" onclick="dive('+i+','+j+')">'+(i===2?'进入教程':'查看详情')+' →</button>'
 return localize(html)
}
function showPanel(keep=false){
 if(group===3){education();return}
 let [name,en,children]=groups[group];if(!keep)chart=0
 const ordered=children.map(([n],j)=>({n,j}))
 if(group===4)ordered.reverse()
 leaves.innerHTML='<button class=root onclick="home()">'+name+' ×</button>'+ordered.map(({n,j})=>'<button class="'+(j===leaf?'active':'')+'" onclick="openGroup('+group+','+j+')">'+n+'</button>').join('')
 leaves.style.setProperty('--ink',pts[activeHub].color)
 side.innerHTML='<button class=expand onclick="side.classList.toggle(&quot;expanded&quot;);this.textContent=side.classList.contains(&quot;expanded&quot;)?this.dataset.less:this.dataset.more" data-more="'+tr('展开 ↑','Expand ↑')+'" data-less="'+tr('收起 ↓','Collapse ↓')+'">'+tr('展开 ↑','Expand ↑')+'</button><button class=close onclick="home()">关闭 ×</button><small>'+en.toUpperCase()+'</small><h2>'+name+'</h2>'+ordered.map(({n,j})=>'<button class="tab '+(leaf===j?'selected':'')+'" onclick="openGroup('+group+','+j+')">'+n+'</button>').join('')+'<hr>'+preview(group,leaf)
 side.querySelector('.close').textContent=tr('关闭 ×','Close ×');if(!keep){side.scrollTop=0;side.classList.remove('expanded')}
 const expand=side.querySelector('.expand')
 expand.textContent=side.classList.contains('expanded')?expand.dataset.less:expand.dataset.more
}
function render(keep=false){
 let [label,a]=groups[group][2][leaf],night=idx===2||idx===7
 if(a.studies){
  const study=a.studies.find(item=>item.id===studyId)||a.studies[0]
  a={...study,venue:a.venue,badge:a.badge,disclaimer:a.disclaimer}
  label=study.model
 }
 cover.className=night?'':'light'
 cover.innerHTML='<small>'+groups[group][1].toUpperCase()+'　 /　 XIYUE ZHANG</small><h1>'+label+'<b>.</b></h1><p>'+groups[group][0]+'</p><button class=cta onclick="readMore()">向下阅读　↓</button>'
 if(!keep)layer=0
 let html=group===2?(leaf===0?'<h3>'+a.title+'</h3>'+diagram():(english?lessonEN:tutorialBody)):entry(a)
 if(group===4)html+='<p>'+ (a.disclaimer||D.quant.disclaimer) +'</p>'
 content.innerHTML=html+'<div class=row><button onclick="exitRead()">← 返回'+groups[group][0]+'</button><button onclick="home()">星云主页 ↗</button></div>'
 cover.querySelector('button').textContent=tr('向下阅读 ↓','Read more ↓');if(english)content.innerHTML=localize(content.innerHTML);if(group===2&&!leaf)paintLayer();reader.hidden=false;if(!keep)reader.scrollTop=0
 if(!keep&&!reduced)reader.animate([{opacity:0},{opacity:1}],{duration:320})
}
function route(){dirty=true;side.classList.remove('expanded')
 const legacy={research:1,quant:4,projects:7,education:3,tutorials:2}
 const target=legacy[location.hash.slice(1)]
 if(target)history.replaceState(null,'','#'+pageState(target,firstLeaf(target)))

 let [v,i,j,r,study]=location.hash.slice(1).split('/'),wasReading=!reader.hidden||u>0
 if(v==='classic'){location.replace(original.href);return}group=Object.hasOwn(groups,i)?Number(i):-1;leaf=group>=0&&groups[group][2][j]?Number(j):firstLeaf(group)
 if(group!==3){atlas.hidden=true;document.body.classList.remove('edu');fromHub=null}
 else {u=0;stage=0}
 studyId=study||''
 let deep=group>=0&&r==='read'&&[1,2,4,7].includes(group)
 reader.hidden=true;document.body.classList.remove('reading','night')
 menu.hidden=deep;back.hidden=!deep
 space.hidden=deep
 pins.hidden=intro.hidden=group>=0;leaves.hidden=side.hidden=group<0||deep
 if(group>=0){activeHub=anchors.find(e=>e[0]===group)[1];if(!deep){showPanel();if(wasReading)side.scrollTop=savedTop}}
 if(deep&&groups[group][2][leaf][1].readerUrl){location.replace(groups[group][2][leaf][1].readerUrl);return}
 if(deep){idx=group;stage=1;document.body.classList.toggle('night',idx===2||idx===7);if(u>=1){stage=0;render()}return}
 if(u>0){stage=-1;space.hidden=true}else{stage=0;idx=-1}
}
function begin(){stage=0;idx=-1;space.hidden=false}
onhashchange=route
onkeydown=e=>{if(e.key==='Escape'&&!zoomBox.open){if(!reader.hidden||stage===1)exitRead();else home()}}
document.addEventListener('click',e=>{if(e.target.matches('#side .fig img,#content img')){zoomBox.querySelector('img').src=e.target.src;zoomBox.showModal()}})
function branches(now){
 if(group<0||space.hidden)return
 let x=mobile?w*.5:w*.315,y=mobile?h*.274:h*.49,n=leaves.children.length-1
 let rx=mobile?w*.308:Math.min(w*.177,265),ry=mobile?Math.min(76,h*.092):Math.min(h*.22,170)
 let color=pts[activeHub].color
 for(let k=0;k<=n;k++){
 let a=(k-1)*2*PI/n+(mobile?(n===2?-.64:-.78):(n===2?-.34:-.58)),el=leaves.children[k]
 if([3,6].includes(group)&&k){a=k===1?-PI/2:PI/2}
 let X=x+(k?rx*cos(a)*focus:0),Y=y+(k?ry*sin(a)*focus:0);if(mobile)X=Math.min(w-58,Math.max(58,X))
 if(k){g.lineWidth=1.5;g.strokeStyle=color+'88';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 let f=(t*.39+k*.25)%1;g.fillStyle=color;g.beginPath();g.arc(x+f*(X-x),y+f*(Y-y),3,0,7);g.fill()}
 if(focus<.999||!el.style.left||el._w!==w||el._h!==h){el.style.left=Math.round(X)+'px';el.style.top=Math.round(Y)+'px';el.style.opacity=focus;el._w=w;el._h=h}
 }
}
for(let [i,j] of anchors){let el=document.createElement('button');el.append(document.createElement('span'));el.firstChild.textContent=groups[i][0];el.onclick=()=>openGroup(i);el.style.cssText='--ink:'+pts[j].color+';--halo:'+pts[j].color+'22';pins.append(el);pts[j].el=el}
function diagram(){
 let coords=[[45,106],[159,106],[272,45],[272,165],[388,45],[388,165],[505,106]],links=[[0,1],[1,2],[1,3],[2,4],[3,5],[5,6]]
 return '<div id=demo><svg viewBox="0 0 550 210">'+links.map(([a,b])=>'<line stroke="#7996b6" stroke-width="2" x1="'+coords[a][0]+'" y1="'+coords[a][1]+'" x2="'+coords[b][0]+'" y2="'+coords[b][1]+'"/>').join('')+coords.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="19" fill="'+(i?'#375578':'#f48caa')+'"/>').join('')+'</svg><button onclick="step()">下一层 →</button>　<span id=level>输入 · 起始节点</span><p>以一个节点为起点，青色表示信息已经能到达的邻居。这里展示五层消息传递的感受野，未运行论文模型。</p></div>'
}
let layer=0
function step(){layer=(layer+1)%6;paintLayer()}
function paintLayer(){document.querySelectorAll('#demo circle').forEach((a,i)=>a.setAttribute('fill',!i?'#f48caa':[0,1,2,2,3,3,4][i]<=layer?'#6fdec7':'#375578'));document.querySelector('#demo button').textContent=layer===5?tr('重新开始 ↺','Restart ↺'):tr('下一层 →','Next layer →')
level.textContent=english?(layer?'Layer '+layer+' · '+(layer>=4?'All nodes reached':'Aggregating neighbors'):'Input · Starting node'):layer?'第 '+layer+' 层 · '+(layer>=4?'已覆盖全图':'聚合邻居信息'):'输入 · 起始节点'}
function readMore(){reader.scrollTo({top:content.offsetTop-72,behavior:reduced?'instant':'smooth'})}
reader.onscroll=()=>document.body.classList.toggle('reading',reader.scrollTop>30)
function smooth(a){a=Math.max(0,Math.min(1,a));return a*a*(3-2*a)}
let dirty=true,renderedAt=0,slow=0
for(const [,id] of anchors){
 pts[id].neighbors=edges.filter(([a,b])=>a===id||b===id).map(([a,b])=>a===id?b:a).filter(k=>Math.abs(k-id)<149).slice(0,6)
}
const byColor=[C,N,G].map(col=>[col,edges.filter(([i])=>pts[i].color===col),pts.filter(p=>p.color===col)])
for(const e of ['resize','pointerdown','wheel','scroll','hashchange','click','keydown'])addEventListener(e,()=>dirty=true,{capture:true,passive:true})
function frame(now){
 if(group===3&&Number.isFinite(pts[activeHub].X)){
  if(journey<1||dirty){dirty=false;mapFrame(now)}
  last=now;requestAnimationFrame(frame);return
 }
 const moving=stage||drag||Math.abs(yaw-tx)+Math.abs(pitch-ty)+Math.abs(zoom-tz)>.002||Math.abs(focus-(group>=0?1:0))>.003
 if(!moving&&!dirty&&(!playing||document.hidden||(!reader.hidden&&reader.scrollTop>h*.9)||now-renderedAt<12)){requestAnimationFrame(frame);return}
 dirty=false;renderedAt=now

 let dt=Math.min(55,now-last);last=now;if(playing)t+=dt*.001
 if(stage){u=Math.max(0,Math.min(1,u+stage*(reduced?1:dt/(stage>0?1450:950))));if(stage<0&&u===0)begin();else if(stage>0&&u===1){stage=0;render()}}
 focus+=((group>=0?1:0)-focus)*(reduced?1:1-Math.exp(-dt/205));
 let mix=smooth((u-.18)/.82),arc=sin(PI*u),night=idx===2||idx===7
 let glide=1-Math.exp(-dt/(drag?32:82));yaw+=(tx-yaw)*glide;pitch+=(ty-pitch)*glide;zoom+=(tz-zoom)*glide
 let a=yaw+.17*sin(t*.25)+arc*.25,b=pitch+.08*sin(t*.4),s=mobile?Math.min(w/700,h/1190):Math.min(w/1290,h/880)
 let hub=pts[(anchors.find(e=>e[0]===idx)||anchors[0])[1]]
 g.clearRect(0,0,w,h)
 let scroll=reader.hidden?0:reader.scrollTop,sa=sin(a),ca=cos(a),sb=sin(b),cb=cos(b)
 for(let i=0;i<pts.length;i++){
  let p=pts[i],x=p.x+sin(t*.56+p.z*.02)*7-hub.x*arc,y=p.y+cos(t*.43+p.x*.01)*7-hub.y*arc,z=p.z-hub.z*arc
  if(mobile){
    x=p.portraitX+sin(t*.56+p.z*.02)*7-hub.portraitX*arc
    y=p.portraitY+cos(t*.43+p.x*.01)*7-hub.portraitY*arc
  }
  let q=x*sa+z*ca,d=1250/Math.max(300,1250-q*cb-y*sb),k=d*s*zoom*(1+arc*.95)
  let X=w*.5+(x*ca-z*sa)*k,Y=h*.48+(y*cb-q*sb)*k
  let center=pts[activeHub],v=focus*(1-mix)
  if(v>.001){let dx=p.x-center.x,dy=p.y-center.y,dz=p.z-center.z
   X+=(w*(mobile?.5:.315)+(dx*ca-dz*sa)*s*1.65-X)*v
   Y+=(h*(mobile?.246:.49)+(dy*cb-dz*sb)*s*1.65-Y)*v}
  if(!mix){p.X=X;p.Y=Y;p.rad=Math.max(.6,p.r*d*Math.sqrt(s));continue}
  let row=Math.floor(i/29),col=i%29,l=col/28,f=row/35
  if(night){
   let angle=l*PI*2+f*3+t*.085,depth=(f+t*.025+scroll*.0002)%1,r=((mobile?.29:.21)+depth**2*.67)*(1+.09*sin(angle*4+t))
   p.x2=w*(.5+cos(angle)*r);p.y2=h*(.44+sin(angle)*r);p.size=.75+depth*2
  }else{
   p.x2=w*(f*1.13-.055);p.y2=h*(.65+(l-.5)*.26+.1*sin(f*7+l*3+t*.48)+.08*cos(f*11-l*3-t*.37)-.17*(f-.5))-scroll*.16;p.size=1+l*.8
  }
  p.X=X*(1-mix)+p.x2*mix;p.Y=Y*(1-mix)+p.y2*mix;p.rad=Math.max(.6,p.r*d*Math.sqrt(s)*(1-mix)+p.size*mix)
 }
 if(!space.hidden&&group<0){
 // Keep each clickable marker at exactly the same projection as the graph vertex.
 const boxes=[]
 const small=mobile||h<=550
 for(const [,j] of anchors){
  const p=pts[j],el=p.el,label=el.firstChild
  const x=p.X,y=p.Y
  el.style.transform='translate3d('+(x-16)+'px,'+(y-16)+'px,0)'
  const half=english?(small?37:47):(small?32:42)
  const gap=small?24:28
  const options=[[0,gap],[0,-gap],[half+14,0],[-half-14,0],[half,gap],[-half,gap],[half,-gap],[-half,-gap]]
  let best=Infinity,lx=x,ly=y
  for(let k=0;k<options.length;k++){
   const xx=Math.max(half+3,Math.min(w-half-3,x+options[k][0]))
   const yy=Math.max(small?56:85,Math.min(h-(small?49:70),y+options[k][1]))
   let cost=hypot(xx-x,yy-y)+k*2+(p.last===k?0:10)
   if(Math.abs(xx-w*.5)<(mobile?w*.35:w*.17)+half&&Math.abs(yy-h*.49)<(mobile?Math.min(h*.16,138):Math.min(h*.27,197)))cost+=240
   for(const [bx,by] of boxes)if(Math.abs(xx-bx)<half*2&&Math.abs(yy-by)<30)cost+=500
   for(const [,id] of anchors)if(Math.abs(xx-pts[id].X)<half+6&&Math.abs(yy-pts[id].Y)<19)cost+=600
   if(cost<best){best=cost;lx=xx;ly=yy;p.next=k}
  }
  p.last=p.next;boxes.push([lx,ly])
  const offset='translate('+(lx-x)+'px,'+(ly-y)+'px) translate(-50%,-50%)'
  if(label.style.transform!==offset)label.style.transform=offset
  if(hypot(lx-x,ly-y)>gap+4){g.beginPath();g.moveTo(x,y);g.lineTo(lx,ly);g.strokeStyle=p.color+'99';g.lineWidth=1;g.stroke()}
 if(!mobile&&!drag&&slow<5){let haze=g.createRadialGradient(p.X,p.Y,0,p.X,p.Y,190*s);haze.addColorStop(0,p.color+'19');haze.addColorStop(1,p.color+'00');g.fillStyle=haze;g.fillRect(p.X-190*s,p.Y-190*s,380*s,380*s)}
 }}
 function segment(p,q){g.moveTo(p.X,p.Y);g.lineTo(q.X,q.Y)}
 for(let [col,lines,dots] of byColor){
  let ink=night&&u>.42?(col===C?'#ff95af':col===N?'#9bcaff':'#62dfcc'):col
  g.strokeStyle=g.fillStyle=ink;g.lineWidth=.85
  if(mix<1){g.beginPath();for(let k=0;k<lines.length;k+=(mobile||drag||stage||slow>6?2:1)){let [i,j]=lines[k];segment(pts[i],pts[j])};g.globalAlpha=.22*(1-mix)*(1-.72*focus);g.stroke()}
  if(mix){g.beginPath();for(let i=0;i<pts.length;i++){let p=pts[i];if(p.color!==col)continue;if(i%29)segment(p,pts[i-1]);if(i>=29&&(!night||hypot(p.X-pts[i-29].X,p.Y-pts[i-29].Y)<w*.24))segment(p,pts[i-29])}g.globalAlpha=mix*.25;g.stroke()}
  g.globalAlpha=.78*(1-.63*focus*(1-mix));g.beginPath();for(let p of dots){if(p.X<0||p.X>w||p.Y<0||p.Y>h)continue;if(p.rad<1.1){g.rect(p.X-.8,p.Y-.8,1.6,1.6);continue}g.moveTo(p.X+p.rad,p.Y);g.arc(p.X,p.Y,p.rad,0,7)}g.fill()
 }
 g.globalAlpha=1
 if(!space.hidden&&group<0)for(const [,j] of anchors){
  const root=pts[j]
  g.beginPath()
  for(const k of root.neighbors)segment(root,pts[k])
  g.strokeStyle=root.color+'70';g.lineWidth=1;g.stroke()
 }
 branches(now);slow=Math.max(0,Math.min(12,slow+(performance.now()-now>17?1:-.5)));requestAnimationFrame(frame)
}
labels();requestAnimationFrame(frame)
fetch('tutorials/manifest.json',{cache:'no-cache'}).then(r=>{
 if(!r.ok)throw Error('Tutorial directory unavailable')
 return r.json()
}).then(data=>{catalog=data;groups=graphNotes()}).catch(console.error).finally(route)
