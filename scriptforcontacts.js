
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const bars = document.querySelectorAll('.bars span');
  const signalLabel = document.getElementById('signalLabel');
  const consoleEl = document.getElementById('console');
  const loggedState = document.getElementById('loggedState');
  const refCode = document.getElementById('refCode');
  const submitBtn = document.getElementById('submitBtn');

  const labels = ['Empty', 'Weak', 'Fair', 'Good', 'Strong'];

  function updateSignal(){
    let filled = 0;
    if(nameInput.value.trim().length > 0) filled++;
    if(emailInput.value.trim().length > 0) filled++;
    if(messageInput.value.trim().length > 0) filled++;
    if(subjectInput.value.trim().length > 0) filled++;

    bars.forEach((bar, i) => {
      bar.classList.toggle('lit', i < filled);
    });
    signalLabel.textContent = labels[filled];
  }

  [nameInput, emailInput, subjectInput, messageInput].forEach(el => {
    el.addEventListener('input', updateSignal);
  });

  console.log('Contact form script loaded.');
  function setError(fieldName, msg){
    const el = document.querySelector(`[data-error-for="${fieldName}"]`);
    if(el) el.textContent = msg || '';
  }

  function validate(){
    let valid = true;
    setError('name',''); setError('email',''); setError('message','');

    if(!nameInput.value.trim()){
      setError('name', 'Please enter your name.');
      valid = false;
    }
    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailVal){
      setError('email', 'Please enter your email.');
      valid = false;
    } else if(!emailPattern.test(emailVal)){
      setError('email', 'That email doesn\'t look right.');
      valid = false;
    }
    if(!messageInput.value.trim()){
      setError('message', 'Please write a message.');
      valid = false;
    }
    return valid;
  }

  function generateRef(){
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth()+1).padStart(2,'0');
    const day = String(d.getDate()).padStart(2,'0');
    const rand = Math.floor(1000 + Math.random()*9000);
    return `MSG-${y}${m}${day}-${rand}`;
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!validate()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    // ---------------------------------------------------------------
    // Replace this block with your real submission logic:
    // e.g. fetch('/api/contact', { method:'POST', body: new FormData(form) })
    // or a service like Formspree / Netlify Forms / your own backend.
    // ---------------------------------------------------------------
    setTimeout(() => {
      refCode.textContent = generateRef();
      consoleEl.classList.add('hide-form');
      loggedState.classList.add('show');
    }, 500);
  });

  updateSignal();
