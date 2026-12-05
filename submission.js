import {connectFirebase} from './firebase-config.js';
const form = document.getElementById('submissionForm');
const status = document.getElementById('submissionStatus');
const button = document.getElementById('sendSubmission');
const nickname = document.getElementById('submitNickname');
nickname.value = sessionStorage.getItem('playerNickname') || '';
for (const [id,key] of [['submitAge','playerAge'],['submitEducation','playerEducation'],['submitField','playerField']]) document.getElementById(id).value=sessionStorage.getItem(key)||'';
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const keys = ['mcqFinalScore','room2LastScore','room3Score'];
  const raw = keys.map(k=>sessionStorage.getItem(k));
  const [room1Score,room2Score,room3Score] = raw.map(Number);
  if (!['room1Completed','room2Completed','room3Completed'].every(k=>sessionStorage.getItem(k)==='true') || raw.some(v=>v===null) || ![room1Score,room2Score,room3Score].every(v=>Number.isInteger(v)&&v>=0&&v<=100)) {status.textContent='Complete all three rooms before submitting.';return;}
  button.disabled=true;status.textContent='Submitting…';
  try {
    const {auth,db,authentication,store}=await connectFirebase();
    if (authentication.currentUser && !authentication.currentUser.isAnonymous) throw new Error('Sign out of the administrator portal before submitting as a player.');
    const user=authentication.currentUser || (await auth.signInAnonymously(authentication)).user;
    await db.setDoc(db.doc(store,'submissions',user.uid),{
      username:nickname.value.trim(),ageGroup:document.getElementById('submitAge').value,education:document.getElementById('submitEducation').value,field:document.getElementById('submitField').value,room1Score,room2Score,room3Score,
      rating:Number(document.getElementById('rating').value),feedback:document.getElementById('feedback').value.trim(),createdAt:db.serverTimestamp()
    });
    status.textContent='Thank you. Your results and review were submitted.';
    sessionStorage.setItem('playerNickname',nickname.value.trim());
  } catch(err) {
    console.error("Submission error:", err.code, err.message);
    status.textContent=err.code==='permission-denied'?'Submission not permitted. You may already have submitted in this browser session. Contact the project team if needed.':(err.message==='Firebase is not configured yet.'?err.message:'Unable to submit. Check your connection or contact the project team.');
    button.disabled=false;
  }
});
