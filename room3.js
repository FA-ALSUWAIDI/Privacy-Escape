"use strict";
// Room 3 questions and answer choices from the approved mixed-difficulty PDF.
// Explanations follow its learning points; incorrect-choice notes and tips supplement them.
const scenarios = [
  {
    "q": "You are using AI to improve a school essay. It mentions a classmate and a private incident. What should you do?",
    "a": [
      "Upload everything, including the private incident.",
      "Remove the classmate’s identifying details and use a general example.",
      "Change only the classmate’s first name.",
      "Post the essay publicly first."
    ],
    "correct": 1,
    "explain": "Remove identifying details and avoid sharing someone else’s private experience.",
    "why": "Changing only a first name may leave the classmate recognizable from the incident or other details.",
    "tip": "Use a generalized or fictional example instead of revealing someone else's private experience."
  },
  {
    "q": "A study app asks for a photo of your university ID card to unlock a free feature. What is safest?",
    "a": [
      "Upload both sides of the card.",
      "Hide only the background in the photo.",
      "Do not upload it unless you verify the app and a real need for your ID.",
      "Send your ID to the app’s social media account."
    ],
    "correct": 2,
    "explain": "An ID card contains personal details. Do not share it without a legitimate reason.",
    "why": "Hiding the background does not remove the identifying details on the card; popularity or convenience does not justify collecting it.",
    "tip": "Check the app's legitimacy and whether there is a verified need for identity documentation."
  },
  {
    "q": "You want an AI tool to summarize notes from interviews. The notes include people’s names. What should you do?",
    "a": [
      "Remove names and other identifying details, and use an approved tool.",
      "Replace names with initials and upload immediately.",
      "Upload everything because there are only five people.",
      "Share the original notes with friends."
    ],
    "correct": 0,
    "explain": "Remove identifying information and make sure you are allowed to use the tool.",
    "why": "Initials and other contextual details may still identify participants; small interview groups can increase that risk.",
    "tip": "Check quotations and unique circumstances as well as names before sharing interview notes."
  },
  {
    "q": "A browser extension asks to read every website you visit, including your bank. What should you do?",
    "a": [
      "Allow it because many people use it.",
      "Allow it only while you are banking.",
      "Ignore browser security warnings.",
      "Reject unnecessary access and choose safer permissions or another extension."
    ],
    "correct": 3,
    "explain": "Apps and extensions should have only the access they need.",
    "why": "Broad website permissions may expose sensitive browsing information, including banking activity.",
    "tip": "Choose the least permissions necessary and review extension access regularly."
  },
  {
    "q": "At work, you want AI to sort customer complaints. The file includes customer names and emails. What is best?",
    "a": [
      "Paste the entire file into any free chatbot.",
      "Use an approved tool and remove personal details that are not needed.",
      "Delete names only and post the file publicly.",
      "Replace emails with numbers and assume it is fully anonymous."
    ],
    "correct": 1,
    "explain": "Use approved tools and share only the minimum necessary customer information.",
    "why": "Removing names alone or replacing emails with codes does not guarantee anonymity, and an unapproved service can expose customer records.",
    "tip": "Check workplace approval and remove unnecessary identifiers before processing customer data."
  },
  {
    "q": "You ask AI to interpret a medical result. The document contains your full name, date of birth, patient number, and test values. What is the most appropriate first step?",
    "a": [
      "Upload the original document to get the most accurate answer.",
      "Remove the test values and keep the identifiers.",
      "Use only the relevant values and clinical context, removing unnecessary identifiers; seek professional advice for interpretation.",
      "Post the document publicly for more opinions."
    ],
    "correct": 2,
    "explain": "Sensitive health information warrants heightened data minimization and careful consideration of service data-handling policies.",
    "why": "Personal identifiers are usually unnecessary for a general explanation, while removing the test values removes the information needed for interpretation.",
    "tip": "Share only necessary clinical details in an appropriate service, and seek a qualified clinician's advice."
  },
  {
    "q": "A researcher replaces names with participant codes but keeps the code-to-name key in a separate file. How should the dataset be described?",
    "a": [
      "Pseudonymized, because a linkage key can restore identities.",
      "Fully anonymous, because names were replaced.",
      "Public data, because codes are not names.",
      "Encrypted, because codes were assigned."
    ],
    "correct": 0,
    "explain": "Anonymization requires addressing reasonably foreseeable re-identification, while pseudonymized records remain linkable through the key.",
    "why": "A separate key can reconnect participant codes to individuals, so the dataset is not fully anonymous.",
    "tip": "Protect linkage keys and evaluate indirect identifiers before sharing research records."
  },
  {
    "q": "A public dataset contains age, rare occupation, and neighborhood but no names. An AI tool proposes publishing individual records. What is the main concern?",
    "a": [
      "There is no concern because the data is public.",
      "Only email addresses can identify people.",
      "Publishing is safe if records are sorted randomly.",
      "The combination of quasi-identifiers may single out or re-identify individuals."
    ],
    "correct": 3,
    "explain": "Linkage attacks can exploit quasi-identifiers across multiple sources, especially for small populations or rare characteristics.",
    "why": "Even without names, an unusual combination of age, occupation, and neighborhood may distinguish a person.",
    "tip": "Consider aggregation or generalization and assess linkage risk before releasing records."
  },
  {
    "q": "An AI transcription service offers to process a recorded meeting containing colleagues' voices and a confidential client discussion. What should you do?",
    "a": [
      "Upload it because speech is not personal data.",
      "Confirm authorization and consent where required, use an approved service, and remove unnecessary confidential portions.",
      "Rename the audio file before uploading.",
      "Turn the volume down before uploading."
    ],
    "correct": 1,
    "explain": "Audio processing can involve personal data and third-party confidentiality obligations, regardless of filename or volume.",
    "why": "Renaming a file or lowering its volume does not remove private content, and voices can themselves be identifying.",
    "tip": "Check permission and service approval; exclude confidential sections that are not needed."
  },
  {
    "q": "A team combines public social posts with detailed mobility records to improve an AI recommendation system. Which governance decision best addresses the risk?",
    "a": [
      "Assume public posts mean unrestricted use.",
      "Remove usernames only and release all linked records.",
      "Assess linkage and re-identification risk, limit the data and purpose, and apply appropriate access controls.",
      "Collect more location history to improve precision."
    ],
    "correct": 2,
    "explain": "Purpose limitation, minimization, and linkage-risk assessment help reduce privacy harms from combined datasets.",
    "why": "Combining public posts with detailed movement histories may reveal identity and behavior even if usernames are removed.",
    "tip": "Limit the purpose and data collected, assess linkage risk, and control access to sensitive records."
  }
];
let index=0,score=100,selection=null,submitted=false,errors=[];
const byId=id=>document.getElementById(id);
function node(tag,text,className){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(className)e.className=className;return e;}
function render(){const q=scenarios[index];selection=null;submitted=false;byId('challengeTag').textContent=`SCENARIO ${String(index+1).padStart(2,'0')} / 10`;byId('challengeQuestion').textContent=q.q;byId('challengeScore').textContent=score+'%';byId('challengeProgress').textContent=`${index+1} / 10`;byId('challengeScoreBar').style.width=score+'%';byId('challengeProgressBar').style.width=((index+1)/10*100)+'%';byId('challengeFeedback').hidden=true;const choices=byId('challengeChoices');choices.replaceChildren();q.a.forEach((answer,i)=>{const b=node('button',undefined,'challenge-choice');b.type='button';b.append(node('span',String.fromCharCode(65+i)+'.','letter'),node('span',answer));b.addEventListener('click',()=>{if(submitted)return;selection=i;[...choices.children].forEach((c,j)=>c.classList.toggle('selected',j===i));byId('challengeSubmit').disabled=false;});choices.append(b);});byId('challengeSubmit').disabled=true;byId('challengeSubmit').textContent='Submit Decision';}
function submit(){if(!submitted){if(selection===null)return;submitted=true;const q=scenarios[index],correct=selection===q.correct;if(!correct){score=Math.max(0,score-10);errors.push({number:index+1,question:q.q,correct:q.a[q.correct],why:q.why,tip:q.tip});}sessionStorage.setItem('room3Score',String(score));byId('challengeScore').textContent=score+'%';byId('challengeScoreBar').style.width=score+'%';[...byId('challengeChoices').children].forEach((b,j)=>{b.disabled=true;if(j===q.correct)b.classList.add('correct');else if(j===selection)b.classList.add('incorrect');});const box=byId('challengeFeedback');box.replaceChildren();box.classList.toggle('good',correct);box.append(node('h3',correct?'Correct! Your privacy remains protected.':'Incorrect! −10% Privacy Protection.'));if(!correct){const p=node('p');p.append(node('strong','Correct Answer: '),document.createTextNode(String.fromCharCode(65+q.correct)+'. '+q.a[q.correct]));box.append(p);}const exp=node('p');exp.append(node('strong','Explanation: '),document.createTextNode(q.explain));box.append(exp);if(!correct){const why=node('p');why.append(node('strong','Why is it wrong? '),document.createTextNode(q.why));box.append(why);}const tip=node('p',undefined,'challenge-tip');tip.append(node('strong','Privacy Tip: '),document.createTextNode(q.tip));box.append(tip);box.hidden=false;byId('challengeSubmit').textContent=index===9?'View Mission Results':'Next Scenario →';return;}if(index===9){finish();return;}index++;render();}
function finish(){byId('challengePlay').hidden=true;byId('challengeResults').hidden=false;sessionStorage.setItem('room3Completed','true');sessionStorage.setItem('room3Score',String(score));sessionStorage.setItem('room3Mistakes',JSON.stringify(errors));byId('challengeFinalScore').textContent=score+'%';byId('challengeSummary').textContent=`${10-errors.length} correct decisions out of 10. ${errors.length} privacy decision${errors.length===1?'':'s'} to review.`;const review=byId('challengeReview');review.replaceChildren();if(!errors.length){review.append(node('p','Excellent work. All ten scenarios were answered correctly. Remember to apply these principles when using AI systems.'));return;}errors.forEach(err=>{const card=node('article',undefined,'challenge-review');card.append(node('strong',`Scenario ${err.number}: ${err.question}`),node('p','Correct decision: '+err.correct),node('p','Why it matters: '+err.why),node('p','Privacy tip: '+err.tip));review.append(card);});}
byId('challengeSubmit').addEventListener('click',submit);byId('challengeRetry').addEventListener('click',()=>{index=0;score=100;errors=[];sessionStorage.removeItem('room3Completed');sessionStorage.removeItem('room3Mistakes');sessionStorage.setItem('room3Score','100');byId('challengeResults').hidden=true;byId('challengePlay').hidden=false;render();window.scrollTo(0,0);});render();
