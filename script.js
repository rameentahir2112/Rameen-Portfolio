
const body=document.body;
const themeToggle=document.getElementById("themeToggle");
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
const form=document.getElementById("contactForm");
const status=document.getElementById("formStatus");
document.getElementById("year").textContent=new Date().getFullYear();

function setTheme(theme){
  body.classList.toggle("dark-mode",theme==="dark");
  themeToggle.textContent=theme==="dark"?"☀":"☾";
  themeToggle.setAttribute("aria-label",theme==="dark"?"Switch to light mode":"Switch to dark mode");
  localStorage.setItem("portfolio-theme",theme);
}
setTheme(localStorage.getItem("portfolio-theme")||"light");

themeToggle.addEventListener("click",()=>setTheme(body.classList.contains("dark-mode")?"light":"dark"));

menuToggle.addEventListener("click",()=>{
  const open=navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",open);
});
document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",()=>{
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded","false");
  });
});

form.addEventListener("submit",async e=>{
  e.preventDefault();
  const endpoint=form.getAttribute("action");
  if(endpoint.includes("YOUR_FORM_ID")){
    status.textContent="The form is ready. Connect your Formspree endpoint before deploying.";
    return;
  }
  const button=form.querySelector(".submit-button");
  button.disabled=true; button.textContent="Sending...";
  try{
    const response=await fetch(endpoint,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});
    if(response.ok){status.textContent="Thank you! Your message has been sent.";form.reset();}
    else status.textContent="Something went wrong. Please try again.";
  }catch(error){status.textContent="Unable to send the message right now. Please try again later."}
  finally{button.disabled=false;button.innerHTML='Send Message <span>↗</span>';}
});
