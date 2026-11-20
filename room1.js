/* Privacy Escape — MCQ Mission, Step 3. Runs locally in the browser. */
const questions = [
  {
    "text": "You want AI to help write an email. What should you do?",
    "options": [
      "Include your bank PIN",
      "Use made-up names for private details",
      "Paste your full ID number",
      "Share your account password"
    ],
    "correct": 1,
    "explanation": "Using made-up names lets AI help with writing without exposing real identities.",
    "wrongReason": "Real identifiers and secrets are unnecessary for drafting and may expose private information.",
    "tip": "Replace names, addresses, and account details with placeholders."
  },
  {
    "text": "You want to summarize a private work email using AI. What should you do first?",
    "options": [
      "Remove names and confidential details",
      "Paste everything without checking",
      "Include coworkers' phone numbers",
      "Add customer account numbers"
    ],
    "correct": 0,
    "explanation": "Removing sensitive details lowers the chance of exposing someone else's information.",
    "wrongReason": "Private work messages may contain confidential or third-party information.",
    "tip": "Check workplace rules before uploading work content to AI tools."
  },
  {
    "text": "Before uploading a screenshot to AI, what should you check?",
    "options": [
      "Whether it contains names, notifications, or account details",
      "Whether it is colorful",
      "Whether it is large",
      "Whether it has a funny caption"
    ],
    "correct": 0,
    "explanation": "Screenshots can accidentally show private information outside the main subject.",
    "wrongReason": "Appearance does not determine whether a screenshot is safe to share.",
    "tip": "Crop or blur sensitive details before uploading."
  },
  {
    "text": "An AI tool offers to analyze a spreadsheet of customers. What is safest?",
    "options": [
      "Upload it with all names and emails",
      "Post it publicly",
      "Add more phone numbers",
      "Use an approved tool and minimize or de-identify the data"
    ],
    "correct": 3,
    "explanation": "Approved tools and data minimization reduce unnecessary exposure of customer records.",
    "wrongReason": "Customer records are private and should not be sent to unapproved tools.",
    "tip": "Follow organizational policies for customer data."
  },
  {
    "text": "A website offers 'Sign in with AI' and asks for broad access to your files. What should you do?",
    "options": [
      "Approve every permission",
      "Ignore the permission list",
      "Review permissions and deny unnecessary access",
      "Share your password by email"
    ],
    "correct": 2,
    "explanation": "Permission review helps prevent an app from accessing more data than needed.",
    "wrongReason": "Broad access can expose files and account information unnecessarily.",
    "tip": "Revoke unused third-party app permissions regularly."
  },
  {
    "text": "An AI tool says your chat history may be used to improve its models. What should you do?",
    "options": [
      "Assume all chats are private forever",
      "Review its privacy controls before sharing sensitive content",
      "Send extra documents",
      "Ignore the policy"
    ],
    "correct": 1,
    "explanation": "Privacy settings and retention policies help you understand how conversations may be handled.",
    "wrongReason": "Data handling varies by service; assumptions can be wrong.",
    "tip": "Check retention, training, and deletion options for each AI tool."
  },
  {
    "text": "You need AI to analyze survey responses containing names. What should you do?",
    "options": [
      "Leave all names attached",
      "Include email addresses too",
      "Remove direct identifiers and check for revealing combinations",
      "Publish the raw file"
    ],
    "correct": 2,
    "explanation": "Removing direct identifiers and checking combinations reduces re-identification risk.",
    "wrongReason": "Names and combinations of details can reveal participants.",
    "tip": "Collect and share the minimum survey data necessary."
  },
  {
    "text": "A dataset has no names but includes age, job title, and small town. What is the concern?",
    "options": [
      "It is automatically anonymous",
      "Nobody can identify anyone",
      "It is safe to publish everywhere",
      "The combination may identify someone"
    ],
    "correct": 3,
    "explanation": "Several ordinary details together can sometimes reveal a person's identity.",
    "wrongReason": "Removing names alone does not guarantee anonymity.",
    "tip": "Consider indirect identifiers when preparing datasets."
  },
  {
    "text": "A research file has pseudonyms instead of real names. Is it fully anonymous?",
    "options": [
      "No, a separate key or other details may reconnect identities",
      "Yes, always",
      "Yes, if saved as PDF",
      "Yes, if uploaded to AI"
    ],
    "correct": 0,
    "explanation": "Pseudonymized data can still be linked to people through a key or other information.",
    "wrongReason": "Changing names does not eliminate all re-identification risks.",
    "tip": "Protect linkage keys and restrict access to pseudonymized data."
  },
  {
    "text": "An AI tool offers to combine public social posts with location records. What is the key risk?",
    "options": [
      "Linked datasets may reveal identities and behavior patterns",
      "Public data is always harmless",
      "Combining data guarantees anonymity",
      "Location records never identify people"
    ],
    "correct": 0,
    "explanation": "Linking datasets can reveal patterns and identities not obvious in either source alone.",
    "wrongReason": "Public availability does not eliminate privacy risks from combining information.",
    "tip": "Evaluate re-identification risk before linking or sharing datasets."
  }
];
const $ = id => document.getElementById(id);
let index = 0, score = 100, selected = null, submitted = false;
let mistakes = [];
function saveProgress(){sessionStorage.setItem('privacyScore',String(score));sessionStorage.setItem('mcqProgress',String(index));}
function renderScore(){ $('privacyScore').textContent=score+'%'; $('privacyFill').style.width=score+'%'; document.querySelector('.mcq-meter').setAttribute('aria-valuenow',String(score)); $('privacyFill').style.background=score>=70?'#2dd4bf':score>=40?'#fbbf24':'#fb7185'; saveProgress(); }
function renderQuestion(){const q=questions[index];selected=null;submitted=false;$('questionNumber').textContent=`QUESTION ${String(index+1).padStart(2,'0')} OF ${questions.length}`;$('progressLabel').textContent=`${String(index+1).padStart(2,'0')} / ${questions.length}`;$('progressFill').style.width=`${index/questions.length*100}%`;$('questionText').textContent=q.text;$('answerOptions').replaceChildren();q.options.forEach((answer,i)=>{const btn=document.createElement('button');btn.type='button';btn.className='mcq-answer';btn.innerHTML=`<span class="mcq-letter">${String.fromCharCode(65+i)}</span><span></span>`;btn.lastElementChild.textContent=answer;btn.addEventListener('click',()=>{if(submitted)return;selected=i;document.querySelectorAll('.mcq-answer').forEach(el=>el.classList.remove('selected'));btn.classList.add('selected');$('submitAnswer').disabled=false;});$('answerOptions').append(btn);});$('feedback').hidden=true;$('feedback').replaceChildren();$('submitAnswer').hidden=false;$('submitAnswer').disabled=true;$('nextQuestion').hidden=true;renderScore();}
function addFeedbackLine(container,tag,text){const node=document.createElement(tag);node.textContent=text;container.append(node);}
$('submitAnswer').addEventListener('click',()=>{if(submitted||selected===null)return;submitted=true;const q=questions[index];const correct=selected===q.correct;if(!correct){score=Math.max(0,score-10);mistakes.push({number:index+1,question:q.text,chosen:q.options[selected],answer:q.options[q.correct],explanation:q.explanation,wrongReason:q.wrongReason,tip:q.tip});}renderScore();document.querySelectorAll('.mcq-answer').forEach((btn,i)=>{btn.disabled=true;if(i===q.correct)btn.classList.add('correct');if(i===selected&&!correct)btn.classList.add('incorrect');});const panel=$('feedback');panel.replaceChildren();panel.className='mcq-feedback '+(correct?'is-correct':'is-incorrect');addFeedbackLine(panel,'h3',correct?'✓ Correct! Your privacy remains protected.':'✕ Incorrect! −10% Privacy Protection.');
if(!correct){const label=document.createElement('strong');label.className='feedback-label';label.textContent='Correct Answer:';panel.append(label);addFeedbackLine(panel,'p',String.fromCharCode(65+q.correct)+'. '+q.options[q.correct]);}
const explanationLabel=document.createElement('strong');explanationLabel.className='feedback-label';explanationLabel.textContent='Explanation:';panel.append(explanationLabel);addFeedbackLine(panel,'p',q.explanation);
if(!correct){const wrongLabel=document.createElement('strong');wrongLabel.className='feedback-label';wrongLabel.textContent='Why is it wrong?';panel.append(wrongLabel);addFeedbackLine(panel,'p',q.wrongReason);}
const tipBox=document.createElement('div');tipBox.className='feedback-tip';const tipLabel=document.createElement('strong');tipLabel.textContent='💡 Privacy Tip:';tipBox.append(tipLabel);addFeedbackLine(tipBox,'p',q.tip);panel.append(tipBox);
panel.hidden=false;$('submitAnswer').hidden=true;$('nextQuestion').hidden=false;$('nextQuestion').textContent=index===questions.length-1?'View Mission Results →':'Next Question →';});
$('nextQuestion').addEventListener('click',()=>{if(!submitted)return;index++;if(index<questions.length)renderQuestion();else showResults();});
function showResults(){sessionStorage.setItem('room1Completed','true');sessionStorage.setItem('mcqFinalScore',String(score));sessionStorage.setItem('mcqMistakes',JSON.stringify(mistakes));sessionStorage.setItem('mcqProgress','10');$('quizView').hidden=true;$('resultsView').hidden=false;$('finalScore').textContent=score+'%';$('correctCount').textContent=String(questions.length-mistakes.length);$('incorrectCount').textContent=String(mistakes.length);$('resultSummary').textContent=score===100?'Perfect mission! You recognized every privacy risk.':score>=70?'Mission completed! Review the items below to strengthen your privacy instincts.':'Mission completed. Your debrief highlights important privacy habits to practice.';const review=$('mistakeReview');review.replaceChildren();if(!mistakes.length)addFeedbackLine(review,'p','No mistakes. Excellent work protecting personal information!');mistakes.forEach(m=>{const card=document.createElement('article');card.className='mcq-review-item';addFeedbackLine(card,'h4',`Question ${m.number}: ${m.question}`);addFeedbackLine(card,'p','Your answer: '+m.chosen);addFeedbackLine(card,'p','Correct answer: '+m.answer);addFeedbackLine(card,'p',m.explanation);addFeedbackLine(card,'p','Why it was unsafe: '+m.wrongReason);addFeedbackLine(card,'p','Tip: '+m.tip);review.append(card);});window.scrollTo(0,0);}
$('retryRoom').addEventListener('click',()=>{index=0;score=100;selected=null;submitted=false;mistakes=[];sessionStorage.removeItem('room1Completed');sessionStorage.removeItem('mcqFinalScore');sessionStorage.removeItem('mcqMistakes');$('resultsView').hidden=true;$('quizView').hidden=false;renderQuestion();window.scrollTo(0,0);});
// A reload during an unfinished attempt starts a fresh attempt. Completed scores remain stored separately.
renderQuestion();
