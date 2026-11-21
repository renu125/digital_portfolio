const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
menuToggle?.addEventListener("click",()=>navLinks.classList.toggle("open"));
navLinks?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));

const launcher=document.getElementById("redLauncher"), chat=document.getElementById("redChat");
const greeting=document.getElementById("redGreeting"), messages=document.getElementById("chatMessages");
const input=document.getElementById("chatInput"), form=document.getElementById("chatForm");
function addMessage(text,who){const el=document.createElement("div");el.className=who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el;}
launcher.addEventListener("click",()=>{chat.hidden=!chat.hidden;greeting.hidden=true;if(!chat.hidden)input.focus();});
document.getElementById("chatClose").addEventListener("click",()=>chat.hidden=true);
document.getElementById("greetingClose").addEventListener("click",()=>greeting.hidden=true);
form.addEventListener("submit",async e=>{
 e.preventDefault();const message=input.value.trim();if(!message)return;
 addMessage(message,"user");input.value="";input.disabled=true;
 const send=form.querySelector("button");send.disabled=true;const pending=addMessage("Accessing the system...","bot");
 try{const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});
 const data=await response.json();pending.textContent=data.reply||"No response received.";
 }catch(err){pending.textContent="Connection error. Please check the Flask server.";}
 finally{input.disabled=false;send.disabled=false;input.focus();messages.scrollTop=messages.scrollHeight;}
});
