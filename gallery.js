const schools={
 R:['Richmond College','රිච්මන්ඩ් විද්‍යාලය'],
 S:['Southlands College','සවුත්ලන්ඩ්ස් විද්‍යාලය'],
 G:['Sanghamitta Balika Vidyalaya','සංඝමිත්තා විද්‍යාලය'],
 M:['Mahinda College','මහින්ද විද්‍යාලය'],
 A:['St. Aloysius’ College','ඇලෝසියස් විද්‍යාලය'],
 H:['Sacred Heart Convent','ශ්‍රී හෘදය කන්‍යාරාමය']
};
const streams={B:['Bio','ජීව විද්‍යා'],M:['Maths','ගණිත'],I:['ICT','තොරතුරු හා සන්නිවේදන තාක්ෂණය']};
// Source sheet order. Negative ranks represent island placements.
const students=[
[2021,'B',1,'R','Nithika Jayathilaka','නිතික ජයතිලක'],
[2021,'M',1,'R','Mohamed Asir','මොහොමඩ් ආසීර්'],
[2020,'B',1,'S','Methma Wijesinghe','මෙත්මා විජේසිංහ'],
[2020,'M',1,'R','Harith Madhuranga','හරිත් මධුරංග'],
[2020,'B',1,'R','Supun Dahanayaka','සුපුන් දහනායක'],
[2019,'B',-6,'R','Pavindu Jayasekara','පවින්දු ජයසේකර',1],
[2019,'M',-7,'R','Isun Randila','ඉසුන් රන්දිල',1],
[2019,'M',1,'R','Nadun Sasanga','නදුන් සසංග'],
[2018,'B',-13,'R','Shanuka Kommalage','ශානුක කොම්මලගේ',1],
[2018,'M',-2,'R','Chamindu Liyanage','චමිඳු ලියනගේ'],
[2017,'B',1,'S','K. D. R. E. Rivisarani','කේ. ඩී. ආර්. ඊ. රිවිසරණි'],
[2017,'I',-4,'R','Binura Yasas','බිනුර යසස්',1],
[2017,'M',2,'A','Ashkar Harris','අෂ්කර් හැරිස්'],
[2016,'M',-2,'R','Chathura Jayasankha Gamage','චතුර ජයසංඛ ගමගේ',1],
[2016,'B',1,'R','Aditha Jayasuriya','අදිත ජයසූරිය'],
[2016,'M',2,'M','Anupa Prabhashitha','අනුප ප්‍රභාෂිත'],
[2016,'B',2,'R','Sadeepa Thilakarathna','සදීප තිලකරත්න'],
[2016,'M',3,'R','Shakthi Anjana','ශක්ති අංජන'],
[2016,'B',3,'R','Githma Wimalasena','ගිත්ම විමලසේන'],
[2015,'M',1,'M','P. A. Sameera Sandeepa','පී. ඒ. සමීර සන්දීප'],
[2015,'B',1,'H','Yasara Randombage','යසාරා රන්දොඹගේ'],
[2014,'B',-2,'G','Yasasvi Bhagya','යසස්වි භාග්‍යා'],
[2014,'M',-10,'R','Ashwin de Silva','අශ්වින් ද සිල්වා',1],
[2014,'I',1,'G','T. K. Thenuja Hansani','ටී. කේ. තෙනුජා හංසනි'],
[2013,'B',-5,'R','Shakthi Wijesekara','ශක්ති විජේසේකර',1],
[2013,'M',-1,'R','Aditha Weerasiri Dias','අදිත වීරසිරි ඩයස්'],
[2012,'B',-2,'S','Thisari Athukorala','තිසරි අතුකෝරළ'],
[2012,'M',-10,'M','Dimuthu Asiri Jayawardhana','දිමුතු ආසිරි ජයවර්ධන',1],
[2012,'M',-12,'M','Dasun Madhushan','දසුන් මදුශාන්',2],
[2011,'M',1,'M','A. C. Jayawickrama','ඒ. සී. ජයවික්‍රම'],
[2011,'M',2,'R','Ravi Tharaka','රවි තාරක'],
[2011,'B',1,'S','Geethani Gunawardhana','ගීතානි ගුණවර්ධන'],
[2010,'M',1,'R','Lahiru Kantha','ලහිරු කාන්ත'],
[2010,'B',-2,'S','Wasana Sewwandi','වාසනා සෙව්වන්දි'],
[2009,'B',1,'G','Nadee Senevirathna','නදී සෙනෙවිරත්න'],
[2009,'B',1,'S','Dinithi Kodikara','දිනිති කොඩිකාර'],
[2009,'M',1,'R','Udaranga Wickramasinghe','උදාරංග වික්‍රමසිංහ'],
[2023,'B',-2,'R','Gamitha Senarathna','ගමිත සෙනරත්න'],
[2025,'M',-11,'R','Chamitha Senarathna','චමිත සෙනරත්න',1],
[2022,"M",3,"R","Sudam Munasinghe","සුදම් මුණසිංහ"]
];
const rows=[
 [27,253,[14,166],[173,315],[322,463],[470,611],[618,761],[768,907],[914,1057],[1064,1219]],
 [276,500,[13,165],[171,316],[323,462],[470,611],[618,763],[771,913],[921,1064],[1073,1219]],
 [524,748,[13,165],[173,317],[323,463],[471,614],[621,762],[770,912],[920,1064],[1073,1220]],
 [775,998,[59,220],[228,381],[388,535],[543,690],[698,845],[853,1005],[1014,1172]],
 [1030,1252,[135,292],[299,457],[464,617],[624,777],[784,940],[948,1098]]
];
const frames=rows.flatMap(([top,bottom,...cells])=>cells.map(([left,right])=>[left,top,right-left,bottom-top].join(' ')));
const gallery=document.querySelector('#gallery'),grid=document.querySelector('#profiles'),search=document.querySelector('#findStudent');
const filters=gallery.querySelectorAll('button[data-filter]');
let filter='all';
function topThree(rank){return rank<0 && rank>=-3}
function renderGallery(){
 const si=document.documentElement.lang==='si'?1:0;
 const term=search.value.trim().toLowerCase();
 search.placeholder=si?'නම, පාසල හෝ වසර':'Name, school or year';
 search.setAttribute('aria-label',search.placeholder);
 filters.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.filter===filter));
 const list=students.map(([year,stream,rank,school,en,sinhala,district],id)=>({year,stream,rank,school,en,sinhala,district,id}))
 .filter(s=>(filter==='all'||filter===s.stream||(filter==='island'&&topThree(s.rank)))&&
 [s.year,s.en,s.en.replace("Nadee ","Nadi ").replace("Dasun ","Dansun "),s.sinhala,...(schools[s.school]||[]),...(streams[s.stream]||[])].join(' ').toLowerCase().includes(term))
 .sort((a,b)=>Number(topThree(b.rank))-Number(topThree(a.rank))||(topThree(a.rank)?b.rank-a.rank:0)||b.year-a.year);
 document.querySelector('#total').textContent=si?'සිසුන් ගණන '+list.length:list.length+(list.length===1?' student':' students');
 grid.innerHTML=list.map(({year,stream,rank,school,en,sinhala,district,id})=>{
 const name=si?sinhala:en,place=Math.abs(rank),island=rank<0;
 const rankText=(n,national)=>si?(national?'දිවයිනේ ':'දිස්ත්‍රික්කයේ ')+({1:'ප්‍රථම',2:'දෙවැනි',3:'තෙවැනි'}[n]||n+' වැනි')+' ස්ථානය':(national?'Island ':'District ')+n+({1:'st',2:'nd',3:'rd'}[n]||'th');
 const label=rankText(place,island);
 return `<li class="profile ${topThree(rank)?'island':''}">
 ${portrait(id)}
 <div class="caption"><strong>${topThree(rank)?'<span aria-hidden="true">★ </span>':''}${label}</strong>
 ${district?`<div class="secondary-rank">${rankText(district,false)}</div>`:""}
 <div class="stream">${year}${stream?" · "+streams[stream][si]:""}</div><h4>${name}</h4><div class="school">${school?schools[school][si]:""}</div></div></li>`;
 }).join('');
 document.querySelector('#empty').hidden=list.length!==0;
}
filters.forEach(btn=>btn.onclick=()=>{filter=btn.dataset.filter;renderGallery()});
search.oninput=renderGallery;
document.querySelector('#clear').onclick=()=>{filter='all';search.value='';renderGallery();search.focus()};
renderGallery();
