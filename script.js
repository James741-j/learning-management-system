const courses=[
{id:1,title:'Full-Stack Web Development',cat:'web',icon:'🌐',color:'#6366f1',desc:'Master modern web development from frontend to backend. Learn React, Node.js, databases, and deployment.',rating:4.9,students:12400,lessons:48,hours:32,progress:75,enrolled:true,modules:[{name:'HTML & CSS Fundamentals',duration:'3h',done:true},{name:'JavaScript Deep Dive',duration:'5h',done:true},{name:'React Framework',duration:'6h',done:true},{name:'Node.js & Express',duration:'5h',done:false},{name:'Database Design',duration:'4h',done:false},{name:'Authentication & Security',duration:'3h',done:false},{name:'Deployment & DevOps',duration:'4h',done:false},{name:'Final Project',duration:'2h',done:false}]},
{id:2,title:'Machine Learning Mastery',cat:'ai',icon:'🧠',color:'#ec4899',desc:'From basics to advanced ML algorithms. Covers neural networks, NLP, computer vision, and real-world projects.',rating:4.8,students:8900,lessons:56,hours:40,progress:35,enrolled:true,modules:[{name:'Python for ML',duration:'4h',done:true},{name:'Statistics & Probability',duration:'5h',done:true},{name:'Supervised Learning',duration:'6h',done:false},{name:'Neural Networks',duration:'7h',done:false},{name:'Deep Learning',duration:'6h',done:false},{name:'NLP',duration:'5h',done:false},{name:'Computer Vision',duration:'4h',done:false},{name:'Capstone Project',duration:'3h',done:false}]},
{id:3,title:'React Native Mobile Dev',cat:'mobile',icon:'📱',color:'#06b6d4',desc:'Build cross-platform mobile apps with React Native. From setup to App Store deployment.',rating:4.7,students:6200,lessons:36,hours:24,progress:0,enrolled:false,modules:[{name:'React Native Setup',duration:'2h',done:false},{name:'Core Components',duration:'4h',done:false},{name:'Navigation',duration:'3h',done:false},{name:'State Management',duration:'4h',done:false},{name:'Native Modules',duration:'3h',done:false},{name:'App Deployment',duration:'3h',done:false}]},
{id:4,title:'UI/UX Design Bootcamp',cat:'design',icon:'🎨',color:'#f59e0b',desc:'Learn user-centered design principles, Figma, prototyping, and create a professional design portfolio.',rating:4.9,students:15600,lessons:42,hours:28,progress:90,enrolled:true,modules:[{name:'Design Principles',duration:'3h',done:true},{name:'Color Theory & Typography',duration:'3h',done:true},{name:'Figma Mastery',duration:'5h',done:true},{name:'Wireframing',duration:'3h',done:true},{name:'Prototyping',duration:'4h',done:true},{name:'User Research',duration:'3h',done:true},{name:'Portfolio Project',duration:'4h',done:false}]},
{id:5,title:'Data Science with Python',cat:'data',icon:'📊',color:'#10b981',desc:'Complete data science pipeline: data wrangling, visualization, statistical analysis, and machine learning.',rating:4.6,students:9800,lessons:52,hours:36,progress:0,enrolled:false,modules:[{name:'Python Data Stack',duration:'4h',done:false},{name:'Pandas & NumPy',duration:'5h',done:false},{name:'Data Visualization',duration:'4h',done:false},{name:'Statistical Analysis',duration:'5h',done:false},{name:'Feature Engineering',duration:'4h',done:false},{name:'ML Pipeline',duration:'6h',done:false}]},
{id:6,title:'Advanced CSS & Animations',cat:'web',icon:'✨',color:'#8b5cf6',desc:'Master CSS Grid, Flexbox, animations, and build stunning responsive designs.',rating:4.8,students:7400,lessons:30,hours:20,progress:50,enrolled:true,modules:[{name:'CSS Grid Layout',duration:'3h',done:true},{name:'Flexbox Deep Dive',duration:'3h',done:true},{name:'CSS Animations',duration:'4h',done:false},{name:'Responsive Design',duration:'3h',done:false},{name:'CSS Architecture',duration:'3h',done:false},{name:'Final Project',duration:'4h',done:false}]},
{id:7,title:'AI & Deep Learning',cat:'ai',icon:'🤖',color:'#ef4444',desc:'Understand neural networks, transformers, GANs, and build real AI applications.',rating:4.7,students:5600,lessons:44,hours:35,progress:0,enrolled:false,modules:[{name:'Neural Network Basics',duration:'5h',done:false},{name:'CNNs',duration:'5h',done:false},{name:'RNNs & LSTMs',duration:'5h',done:false},{name:'Transformers',duration:'6h',done:false},{name:'GANs',duration:'5h',done:false},{name:'AI Ethics',duration:'3h',done:false}]},
{id:8,title:'Flutter App Development',cat:'mobile',icon:'🦋',color:'#0ea5e9',desc:'Build beautiful cross-platform apps with Flutter and Dart programming language.',rating:4.5,students:4200,lessons:38,hours:26,progress:0,enrolled:false,modules:[{name:'Dart Language',duration:'4h',done:false},{name:'Flutter Widgets',duration:'5h',done:false},{name:'State Management',duration:'4h',done:false},{name:'Firebase Integration',duration:'4h',done:false},{name:'App Publishing',duration:'3h',done:false}]},
];

let currentCourse=null;

function showSection(section,el){
    document.querySelectorAll('.section').forEach(s=>s.style.display='none');
    document.getElementById(section+'Section').style.display='block';
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
    if(el)el.classList.add('active');
    if(section==='progress')renderProgress();
}

function renderStats(){
    const enrolled=courses.filter(c=>c.enrolled);
    const completed=enrolled.filter(c=>c.progress>=100).length;
    const totalHours=enrolled.reduce((s,c)=>s+Math.round(c.hours*c.progress/100),0);
    document.getElementById('statsGrid').innerHTML=[
        {icon:'📚',value:enrolled.length,label:'Enrolled Courses'},
        {icon:'✅',value:completed,label:'Completed'},
        {icon:'⏰',value:totalHours+'h',label:'Hours Learned'},
        {icon:'🏆',value:'6',label:'Certificates'}
    ].map(s=>`<div class="stat-card"><div class="stat-icon">${s.icon}</div><div class="stat-value">${s.value}</div><div class="stat-label">${s.label}</div></div>`).join('');
}

function renderContinue(){
    const cont=courses.filter(c=>c.enrolled&&c.progress<100&&c.progress>0);
    document.getElementById('continueList').innerHTML=cont.map(c=>`<div class="continue-item" onclick="openCourse(${c.id})"><div class="ci-icon" style="background:${c.color}20;color:${c.color}">${c.icon}</div><div class="ci-info"><div class="ci-title">${c.title}</div><div class="ci-meta">${c.lessons} lessons · ${c.hours}h</div></div><div class="ci-progress"><strong style="color:${c.color}">${c.progress}%</strong></div></div>`).join('');
}

function renderAchievements(){
    const achs=[{icon:'🎯',name:'First Course'},{icon:'🔥',name:'7 Day Streak'},{icon:'⭐',name:'Top Student'},{icon:'💡',name:'Quick Learner'},{icon:'🏅',name:'Hard Worker'},{icon:'🎓',name:'Graduate'}];
    document.getElementById('achievements').innerHTML=achs.map(a=>`<div class="achievement"><div class="achievement-icon">${a.icon}</div><div class="achievement-name">${a.name}</div></div>`).join('');
}

function renderSchedule(){
    const items=[
        {time:'09:00',title:'React Framework - Hooks Deep Dive',type:'Video',color:'#6366f1'},
        {time:'11:00',title:'ML Assignment Due',type:'Assignment',color:'#ec4899'},
        {time:'14:00',title:'Live: CSS Advanced Workshop',type:'Live',color:'#f59e0b'},
        {time:'16:00',title:'Design Review Session',type:'Meeting',color:'#10b981'},
    ];
    document.getElementById('schedule').innerHTML=items.map(s=>`<div class="schedule-item"><span class="schedule-time">${s.time}</span><span class="schedule-title">${s.title}</span><span class="schedule-type" style="background:${s.color}20;color:${s.color}">${s.type}</span></div>`).join('');
}

function renderCourses(list=courses){
    document.getElementById('coursesGrid').innerHTML=list.map(c=>`<div class="course-card" onclick="openCourse(${c.id})"><div class="course-banner" style="background:linear-gradient(135deg,${c.color}30,${c.color}10)">${c.icon}${c.enrolled?`<span class="course-badge" style="background:${c.color}">Enrolled</span>`:''}</div><div class="course-info"><div class="course-cat" style="color:${c.color}">${c.cat}</div><div class="course-title">${c.title}</div><div class="course-meta">${c.lessons} lessons · ${c.hours} hours</div><div class="course-footer"><span class="course-rating">${'★'.repeat(Math.floor(c.rating))} ${c.rating}</span><span class="course-students">👥 ${c.students.toLocaleString()}</span></div>${c.enrolled?`<div class="course-progress-bar"><div class="course-progress-fill" style="width:${c.progress}%;background:${c.color}"></div></div>`:''}</div></div>`).join('');
}

function filterCourses(){const q=document.getElementById('courseSearch').value.toLowerCase();renderCourses(courses.filter(c=>c.title.toLowerCase().includes(q)))}
function filterCategory(cat){renderCourses(cat==='all'?courses:courses.filter(c=>c.cat===cat))}

function openCourse(id){
    currentCourse=courses.find(c=>c.id===id);if(!currentCourse)return;
    const m=document.getElementById('courseModal');m.classList.add('active');
    document.getElementById('modalBanner').style.background=`linear-gradient(135deg,${currentCourse.color}30,${currentCourse.color}10)`;
    document.getElementById('modalBanner').textContent=currentCourse.icon;
    document.getElementById('modalTitle').textContent=currentCourse.title;
    document.getElementById('modalMeta').innerHTML=`⭐ ${currentCourse.rating} · 👥 ${currentCourse.students.toLocaleString()} · 📚 ${currentCourse.lessons} lessons · ⏰ ${currentCourse.hours}h`;
    document.getElementById('modalDesc').textContent=currentCourse.desc;
    document.getElementById('moduleList').innerHTML=currentCourse.modules.map(m=>`<div class="module-item"><div class="module-check ${m.done?'done':''}">${m.done?'✓':''}</div><span>${m.name}</span><span class="module-duration">${m.duration}</span></div>`).join('');
    document.getElementById('enrollBtn').textContent=currentCourse.enrolled?'Continue Learning':'Enroll Now — Free';
}

function closeModal(){document.getElementById('courseModal').classList.remove('active')}
function enrollCourse(){if(!currentCourse)return;currentCourse.enrolled=true;showToast('Enrolled successfully! 🎉');closeModal();renderAll()}

function renderProgress(){
    const enrolled=courses.filter(c=>c.enrolled);
    document.getElementById('progressOverview').innerHTML=enrolled.map(c=>`<div class="progress-card"><div class="pc-header"><span class="pc-title">${c.icon} ${c.title}</span><span class="pc-pct">${c.progress}%</span></div><div class="pc-bar"><div class="pc-fill" style="width:${c.progress}%;background:${c.color}"></div></div><div class="pc-stats"><span>${c.modules.filter(m=>m.done).length}/${c.modules.length} modules</span><span>${Math.round(c.hours*c.progress/100)}/${c.hours}h completed</span></div></div>`).join('');
    drawActivityChart();
}

function drawActivityChart(){
    const canvas=document.getElementById('activityChart');if(!canvas)return;
    const ctx=canvas.getContext('2d');canvas.width=canvas.parentElement.offsetWidth-40;canvas.height=250;
    const w=canvas.width,h=canvas.height,p=40;
    const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const data=[2.5,1.8,3.2,2.1,4.5,3.8,2.9];
    const max=Math.max(...data)*1.2;
    const barW=(w-p*2)/days.length-12;
    days.forEach((d,i)=>{
        const x=p+i*((w-p*2)/days.length)+6;
        const barH=(data[i]/max)*(h-p*2);
        const y=h-p-barH;
        const grad=ctx.createLinearGradient(x,y,x,h-p);grad.addColorStop(0,'#6366f1');grad.addColorStop(1,'#6366f140');
        ctx.fillStyle=grad;ctx.beginPath();ctx.roundRect(x,y,barW,barH,[6,6,0,0]);ctx.fill();
        ctx.fillStyle='#7070a0';ctx.font='11px Inter';ctx.textAlign='center';ctx.fillText(d,x+barW/2,h-15);
        ctx.fillText(data[i]+'h',x+barW/2,y-8);
    });
}

function showToast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('active');setTimeout(()=>t.classList.remove('active'),2500)}

function renderAll(){renderStats();renderContinue();renderAchievements();renderSchedule();renderCourses()}
renderAll();
