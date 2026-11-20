"use strict";
const key=k=>sessionStorage.getItem(k);
const completed=['room1Completed','room2Completed','room3Completed'].every(k=>key(k)==='true');
document.getElementById('reportLocked').hidden=completed;
document.getElementById('reportContent').hidden=!completed;
if(completed){
 const mcq=Number(key('mcqFinalScore')),scan=Number(key('room2LastScore')),challenge=Number(key('room3Score'));
 const hasScores=['mcqFinalScore','room2LastScore','room3Score'].every(k=>key(k)!==null);
 const valid=hasScores&&[mcq,scan,challenge].every(v=>Number.isFinite(v)&&v>=0&&v<=100);
 if(!valid){document.getElementById('reportContent').hidden=true;document.getElementById('reportLocked').hidden=false;}
 else{
 document.getElementById('reportMcq').textContent=mcq+'%';document.getElementById('reportScanner').textContent=scan+'%';document.getElementById('reportChallenge').textContent=challenge+'%';document.getElementById('quizAverage').textContent=Math.round((mcq+challenge)/2)+'%';
 const badges=[['Mission Explorer','Complete all three rooms',true],['Privacy Guardian','Score at least 80% in both quiz rooms',mcq>=80&&challenge>=80],['Anonymization Specialist','Earn at least 90% in Room 1',mcq>=90],['Scenario Strategist','Earn at least 90% in Room 3',challenge>=90]];
 const achievementRoot=document.getElementById('achievements');badges.forEach(([name,description,earned])=>{const card=document.createElement('div');card.className='achievement '+(earned?'achievement-earned':'achievement-locked');const title=document.createElement('strong');title.textContent=(earned?'✓ ':'○ ')+name;const detail=document.createElement('p');detail.textContent=description;card.append(title,detail);achievementRoot.append(card);});
 const recommendations=document.getElementById('reportRecommendations');const add=t=>{const li=document.createElement('li');li.textContent=t;recommendations.append(li);};
 if(mcq<80)add('Review Room 1 explanations, particularly direct identifiers, pseudonymization, and data minimization.');
 if(challenge<80)add('Revisit the scenario decisions and practice identifying indirect disclosure and third-party confidentiality risks.');
 if(scan<80)add('Revise your fictional prompt to omit unnecessary identifiers and reassess the disclosure patterns.');
 if(mcq>=80&&challenge>=80&&scan>=80)add('Strong results across the activities. Continue to verify context, organizational policy, and third-party consent before using AI tools.');
 add('A high heuristic score does not guarantee anonymity; review unique circumstances and combinations of details manually.');
 let mistakes=[];try{mistakes=JSON.parse(key('mcqMistakes')||'[]');if(!Array.isArray(mistakes))mistakes=[];}catch{};
 const review=document.getElementById('reportMistakes');if(!mistakes.length){review.textContent='No recorded mistakes in Room 1.';}else mistakes.forEach(m=>{const item=document.createElement('article');item.className='report-mistake';const title=document.createElement('strong');title.textContent=`Question ${m.number}: ${m.question}`;const note=document.createElement('p');note.textContent=`Correct answer: ${m.answer}. ${m.explanation} Privacy tip: ${m.tip}`;item.append(title,note);review.append(item);});
 let categories=[];try{categories=JSON.parse(key('room2RiskCategories')||'[]');if(!Array.isArray(categories))categories=[];}catch{};
 let challengeMistakes=[];
 try{challengeMistakes=JSON.parse(key('room3Mistakes')||'[]');if(!Array.isArray(challengeMistakes))challengeMistakes=[];}catch{challengeMistakes=[];}
 const challengeReview=document.getElementById('reportChallengeMistakes');
 if(!challengeMistakes.length){challengeReview.textContent='No recorded mistakes in Room 3.';}
 else challengeMistakes.forEach(m=>{
   const item=document.createElement('article');item.className='report-mistake';
   const heading=document.createElement('strong');heading.textContent=`Scenario ${m.number}: ${m.question||''}`;
   const decision=document.createElement('p');decision.textContent='Correct decision: '+(m.correct||'');
   const explanation=document.createElement('p');explanation.textContent='Why this decision matters: '+(m.why||'');
   const tip=document.createElement('p');tip.textContent='Privacy Tip: '+(m.tip||'');
   item.append(heading,decision,explanation,tip);challengeReview.append(item);
 });
 document.getElementById('reportRisks').textContent=categories.length?'Last assessment detected these potential risk categories: '+categories.join(', ')+'.':'The last assessment detected no predefined risk categories. This does not establish anonymity.';
 }
}
