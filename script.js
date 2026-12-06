(() => {
  const phoneFrame = document.getElementById('phoneFrame');
  const statusEl = document.getElementById('demoCallStatus');
  const avatarEl = document.getElementById('demoAvatar');
  const answerLabel = document.getElementById('demoAnswerLabel');
  const ringingActions = document.getElementById('demoRingingActions');
  const inCallActions = document.getElementById('demoInCallActions');
  const btnAnswer = document.getElementById('demoAnswer');
  const btnDecline = document.getElementById('demoDecline');
  const btnEndCall = document.getElementById('demoEndCall');
  const modeTabs = document.querySelectorAll('.mode-tab');

  let currentMode = 'phone';
  let timerId = null;
  let seconds = 0;

  const modeConfig = {
    phone: { status: 'Incoming call\u2026', acceptText: 'Answer' },
    whatsapp: { status: 'WhatsApp voice call', acceptText: 'Accept' },
    iphone: { status: 'iPhone', acceptText: 'Accept' }
  };

  function formatTime(totalSec) {
    const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }

  function resetToRinging() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    seconds = 0;
    const cfg = modeConfig[currentMode];
    statusEl.textContent = cfg.status;
    answerLabel.textContent = cfg.acceptText;
    avatarEl.classList.add('pulsing');
    ringingActions.classList.remove('hidden');
    inCallActions.classList.add('hidden');
  }

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      modeTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      currentMode = tab.dataset.mode || 'phone';
      phoneFrame.setAttribute('data-mode', currentMode);
      resetToRinging();
    });
  });

  btnAnswer.addEventListener('click', () => {
    avatarEl.classList.remove('pulsing');
    ringingActions.classList.add('hidden');
    inCallActions.classList.remove('hidden');
    seconds = 0;
    statusEl.textContent = '00:00';
    timerId = setInterval(() => {
      seconds += 1;
      statusEl.textContent = formatTime(seconds);
    }, 1000);
  });

  function handleEndOrDecline() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    statusEl.textContent = 'Call ended';
    setTimeout(resetToRinging, 750);
  }

  btnDecline.addEventListener('click', handleEndOrDecline);
  btnEndCall.addEventListener('click', handleEndOrDecline);
})();
