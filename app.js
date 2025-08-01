// app.js

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
import { modules } from './modules.js';
import { realWorldSimulations } from './real_world_simulations.js';

const supabaseUrl = 'https://yuxtxfhwnvbfmaxsqrll.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl1eHR4Zmh3bnZiZm1heHNxcmxsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwNzAwNDUsImV4cCI6MjA2OTY0NjA0NX0.xza3S8j6Xa37vJlTWLT8k7wWjMDmwvq4DbhKX_9D_Lc';
const supabase = createClient(supabaseUrl, supabaseKey);
window.correctSfx = new Audio('assets/correct-sound.mp3');
window.wrongSfx = new Audio('assets/wrong-sound.mp3');
document.addEventListener('click', () => {correctSfx.muted = false; wrongSfx.muted = false;});



window.supabase = supabase;

window.modules = modules;
window.realWorldSimulations = realWorldSimulations;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

let unlockedLevels = {
  easy: true,
  medium: false,
  hard: false
};

document.addEventListener('DOMContentLoaded', () => {
  const loginScr = document.getElementById('login-screen');
  const registerScr = document.getElementById('register-screen');
  const welcomeScr = document.getElementById('welcome-screen');
  const selectionScr = document.getElementById('selection-screen');
  const notesScr = document.getElementById('notes-screen');
  const levelScr = document.getElementById('level-select-container');
  const quizScr = document.getElementById('quiz-screen');

  const clickSfx=document.getElementById('click-sfx'), bgMusic=document.getElementById('bg-music');
  const linkToRegister = document.getElementById('link-to-register');
  const linkToLogin = document.getElementById('link-to-login');
  const btnLogin = document.getElementById('btn-login');
  const btnRegister = document.getElementById('btn-register');
  const loginUserInput = document.getElementById('login-username');
  const loginPassInput = document.getElementById('login-password');
  const regUserInput = document.getElementById('register-username');
  const regPassInput = document.getElementById('register-password');

  const btnStart = document.getElementById('btn-start');
  const btnQuit = document.getElementById('btn-quit');
  const btnViewLeaderboard = document.getElementById('btn-view-leaderboard');
  const btnBackLeaderboard = document.getElementById('btn-back-from-leaderboard');
  const btnSimulations = document.getElementById('btn-simulations');btnSimulations.onclick = () => {
    showSimulations();
  };
    const simLevelScr = document.getElementById('sim-level-select');
  const btnSimEasy = document.getElementById('sim-lvl-easy');
  const btnSimMedium = document.getElementById('sim-lvl-medium');
  const btnSimHard = document.getElementById('sim-lvl-hard');
  const btnBackFromSimLevel = document.getElementById('btn-back-from-sim-select');

  let currentSimLevel = '';

      btnSimEasy.onclick = () => {
  if (unlockedLevels.easy) startSimLevel('easy');
  else alert("🔒 This level is locked. Complete the previous level to unlock it.");
};
btnSimMedium.onclick = () => {
  if (unlockedLevels.medium) startSimLevel('medium');
  else alert("🔒 This level is locked. Complete the previous level to unlock it.");
};
btnSimHard.onclick = () => {
  if (unlockedLevels.hard) startSimLevel('hard');
  else alert("🔒 This level is locked. Complete the previous level to unlock it.");
};

  btnBackFromSimLevel.onclick = () => {
    simLevelScr.classList.add('hidden');
    selectionScr.classList.remove('hidden');
  };

   document.getElementById('btn-sim-next').onclick = () => {
  document.getElementById('sim-end-screen').classList.add('hidden');

  if (currentSimLevel === 'easy') {
    unlockedLevels.medium = true;
    startSimLevel('medium');
  } else if (currentSimLevel === 'medium') {
    unlockedLevels.hard = true;
    startSimLevel('hard');
  } else {
    // If already at hard, return to selection screen
    selectionScr.classList.remove('hidden');
  }
};

 document.getElementById('btn-sim-back').onclick = () => {
  document.getElementById('sim-end-screen').classList.add('hidden');
  document.getElementById('sim-level-select').classList.remove('hidden');
};

  const btnBack = document.getElementById('btn-back');
  const btnBackNotes = document.getElementById('btn-back-notes');
  const btnBackLevel = document.getElementById('btn-back-level');
  const btnBackSim = document.getElementById('btn-back-sim');

  const moduleList = document.getElementById('module-list');
  const notesTitle = document.getElementById('notes-title');
  const notesCont = document.getElementById('notes-content');
  const lvlEasy = document.getElementById('lvl-easy');
  const lvlMedium = document.getElementById('lvl-medium');
  const lvlHard = document.getElementById('lvl-hard');
  const quizEnd = document.getElementById('quiz-end');
  const scoreEl = document.getElementById('score');
  const progressEl = document.getElementById('progress');
  const inbox = document.getElementById('inbox');
  const emailText = document.getElementById('email-text');
  const emailLink = document.getElementById('email-link');

const simTitle = document.getElementById('sim-title');
const simDescription = document.getElementById('sim-description');
const simFeedback = document.getElementById('sim-feedback');
const simOptions = document.getElementById('sim-options');
const simScreen = document.getElementById('simulation-screen');
const simMusic = document.getElementById('sim-music');
const simCurrentScore = document.getElementById('sim-current-score');
const simEndScore = document.getElementById('sim-end-score');
const simEndMessage = document.getElementById('sim-end-message');


  const safeBtn = document.getElementById('btn-safe');
  const threatBtn = document.getElementById('btn-threat');
  const btnRestart = document.getElementById('btn-restart');
  const btnNextLevel = document.getElementById('btn-next-level');
  const btnBackEnd = document.getElementById('btn-back-end');
  const btnBackQuiz = document.getElementById('btn-back-quiz');
  const correctSfx = new Audio('assets/correct-sound.mp3'); const wrongSfx   = new Audio('assets/wrong-sound.mp3');
  const congratsSfx = new Audio('assets/congrats-sound.mp3'); const levelCongratsSfx = new Audio('assets/level-sound.mp3');
  const tryAgainSfx = new Audio('assets/tryagain-sound.mp3');


  let simIndex = 0;
  let simScore = 0;



  let currentModuleId, currentLevel, questions = [], qIndex = 0, score = 0, correctCount = 0;

  function updateLevelButtons() {
    lvlEasy.disabled = !unlockedLevels.easy;
    lvlMedium.disabled = !unlockedLevels.medium;
    lvlHard.disabled = !unlockedLevels.hard;
  }

  linkToRegister.onclick = () => {
    loginScr.classList.add('hidden');
    registerScr.classList.remove('hidden');
  };

  linkToLogin.onclick = () => {
    registerScr.classList.add('hidden');
    loginScr.classList.remove('hidden');
  };

  btnRegister.onclick = async () => {
  const email = regUserInput.value.trim();
  const password = regPassInput.value;
  if (!email || !password) return alert('Fill both');

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return alert('Error: ' + error.message);

  // Add user to profiles table for leaderboard use
  if (data?.user?.id) {
    await supabase.from('profiles').upsert({
      id: data.user.id,
      email: email
    });
  }

  regUserInput.value = '';
  regPassInput.value = '';
  registerScr.classList.add('hidden');
  loginScr.classList.remove('hidden');
};


  btnLogin.onclick = async () => {
  const email = loginUserInput.value.trim();
  const password = loginPassInput.value;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return alert('Login failed: ' + error.message);

  window.currentUser = data.user;
  loginUserInput.value = '';
  loginPassInput.value = '';
  loginScr.classList.add('hidden');
  welcomeScr.classList.remove('hidden');

  // 👇 Add this line
  checkAdminAccess(data.user.id);
};


  // Audio feedback
    document.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON'){clickSfx.currentTime=0;clickSfx.play().catch(()=>{});}});

  btnQuit.onclick = async () => {
    await supabase.auth.signOut();
    bgMusic.pause();
    window.currentUser = null;
    welcomeScr.classList.add('hidden');
    loginScr.classList.remove('hidden');
  };

  btnStart.onclick = () => {
    welcomeScr.classList.add('hidden');
    populateModules();
    selectionScr.classList.remove('hidden');
  };

  btnBack.onclick = () => {
    selectionScr.classList.add('hidden');
    welcomeScr.classList.remove('hidden');
  };

  btnBackNotes.onclick = () => {
    notesScr.classList.add('hidden');
    selectionScr.classList.remove('hidden');
  };

  btnBackLevel.onclick = () => {
    levelScr.classList.add('hidden');
    notesScr.classList.remove('hidden');
    updateLevelButtons();
  };

  btnBackSim.onclick = () => {
  document.getElementById('simulation-screen').classList.add('hidden');
  selectionScr.classList.remove('hidden');
  document.getElementById('sim-music').pause();
  };


  document.getElementById('btn-proceed').onclick = () => {
    notesScr.classList.add('hidden');
    updateLevelButtons();
    levelScr.classList.remove('hidden');
  };

  lvlEasy.onclick = () => startQuiz('easy');
  lvlMedium.onclick = () => startQuiz('medium');
  lvlHard.onclick = () => startQuiz('hard');

  function startQuiz(level) {
    currentLevel = level;
    questions = modules[currentModuleId].questions[level].slice();
    shuffle(questions);
    qIndex = 0;
    score = 0;
    correctCount = 0;
    quizEnd.classList.add('hidden');
    levelScr.classList.add('hidden');
    quizScr.classList.remove('hidden');
    showQuestion();
     // 5) Start background music fresh
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => {});
  }

  function showQuestion() {
    if (qIndex >= questions.length) return endQuiz();
    const q = questions[qIndex];
    emailText.textContent = q.text;
    if (q.url) {
      emailLink.href = q.url;
      emailLink.textContent = q.url;
      emailLink.style.display = 'block';
    } else {
      emailLink.style.display = 'none';
    }
    inbox.innerHTML = `<div class="email">${q.text}</div>`;
    progressEl.textContent = `${qIndex + 1}/${questions.length}`;
    scoreEl.textContent = `Score: ${score}`;
  }

  function handleAnswer(isThreat) {
  const q = questions[qIndex];
  const isRight = (isThreat === q.isCorrect);
  const card = inbox.querySelector('.email');

  // Play sound based on correctness
  if (isRight) correctSfx.play();
  else wrongSfx.play();

  // Flash animation on email card
  card.classList.remove('correct', 'incorrect');
  void card.offsetWidth; // force reflow
  card.classList.add(isRight ? 'correct' : 'incorrect');

  // Update score
  if (isRight) {
    correctCount++;
    score++;
  }

  qIndex++;
  setTimeout(showQuestion, 500);
}


  safeBtn.onclick = () => handleAnswer(false);
  threatBtn.onclick = () => handleAnswer(true);

  function endQuiz() {
  quizEnd.classList.remove('hidden');
  emailLink.style.display = 'none';
  scoreEl.textContent = `Score: ${score}`;

  const isPerfectScore = score === questions.length;
  const isFinalLevel = currentLevel === 'hard';

  // Unlock next level if perfect score
  if (isPerfectScore) {
    if (currentLevel === 'easy') unlockedLevels.medium = true;
    if (currentLevel === 'medium') unlockedLevels.hard = true;
  }

  // Set final message and play corresponding sound
  let message = '';

  if (!isPerfectScore) {
    message = `Game Over! You scored ${score} of ${questions.length}. Try again to unlock the next level.`;
    tryAgainSfx.currentTime = 0;
    tryAgainSfx.play();
  } else if (!isFinalLevel) {
    message = `✅ Level Complete! You scored ${score} of ${questions.length}. Great job! You’ve unlocked the next level.`;
    levelCongratsSfx.currentTime = 0;
    levelCongratsSfx.play();
  } else {
    message = `🎉 Congratulations! You have perfectly completed all levels in this module!`;
    congratsSfx.currentTime = 0;
    congratsSfx.play();
    launchConfetti();
  }

  // Display message
  emailText.textContent = message;

  // Show next level button only if not final and score is perfect
  btnNextLevel.style.display = (isPerfectScore && !isFinalLevel) ? 'inline-block' : 'none';

  // Pause background music only after everything
  bgMusic.pause();

  saveResult();
}

function launchConfetti() {
  const duration = 2000;
  const animationEnd = Date.now() + duration;

  const confettiInterval = setInterval(() => {
    if (Date.now() > animationEnd) {
      clearInterval(confettiInterval);
      return;
    }

    confetti({
      particleCount: 40,
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      origin: {
        x: Math.random(),
        y: Math.random() - 0.2
      }
    });
  }, 250);
}


  btnRestart.onclick = () => {
    quizEnd.classList.add('hidden');
    startQuiz(currentLevel);
  };

  btnBackQuiz.onclick = () => {
    quizEnd.classList.add('hidden');
    quizScr.classList.add('hidden');
    updateLevelButtons();
    levelScr.classList.remove('hidden');
    bgMusic.pause();
  };

  btnBackEnd.onclick = () => {
    quizEnd.classList.add('hidden');
    quizScr.classList.add('hidden');
    selectionScr.classList.remove('hidden');
  };

  btnNextLevel.onclick = () => {
  quizEnd.classList.add('hidden');
  if (currentLevel === 'easy') {
    startQuiz('medium');
  } else if (currentLevel === 'medium') {
    startQuiz('hard');
  }
};


  btnViewLeaderboard.onclick = showLeaderboard;
  btnBackLeaderboard.onclick = () => {
    document.getElementById('leaderboard-screen').classList.add('hidden');
    welcomeScr.classList.remove('hidden');
  };

  function populateModules() {
    moduleList.innerHTML = '';
    Object.entries(modules).forEach(([id, mod]) => {
      const btn = document.createElement('button');
      btn.className = 'btn secondary';
      btn.textContent = mod.name;
      btn.onclick = () => showNotes(id);
      moduleList.appendChild(btn);
    });
  }
function showSimulations() {
  selectionScr.classList.add('hidden');
  btnSimEasy.disabled = !unlockedLevels.easy;
btnSimMedium.disabled = !unlockedLevels.medium;
btnSimHard.disabled = !unlockedLevels.hard;
  document.getElementById('sim-level-select').classList.remove('hidden');

}

function startSimLevel(level) {
   currentSimLevel = level;
  currentSimLevel = level;
  const levelSims = realWorldSimulations.filter(sim => sim.level === level);
  shuffle(levelSims);
  simIndex = 0;
  simScore = 0;
  showSim(simIndex);
  document.getElementById('sim-level-select').classList.add('hidden');
  document.getElementById('simulation-screen').classList.remove('hidden');
  document.getElementById('sim-music').currentTime = 0;
  document.getElementById('sim-music').play().catch(() => {});
  


  function showSim(i) {
  simIndex = i;
  const sim = levelSims[simIndex];

  simTitle.textContent = sim.title;
  simDescription.textContent = sim.description;
  simFeedback.textContent = '';
  simFeedback.className = 'feedback';
  simOptions.innerHTML = '';

  sim.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'btn secondary';
    btn.textContent = opt.text;

    btn.onclick = () => {
      simFeedback.textContent = opt.feedback;
      simFeedback.className = opt.isCorrect ? 'feedback correct' : 'feedback incorrect';

      try {
        (opt.isCorrect ? window.correctSfx : window.wrongSfx).play().catch(console.warn);
      } catch (e) {
        console.warn("Sound error:", e);
      }

      if (opt.isCorrect && !btn.disabled) {
        simScore++;
        simCurrentScore.textContent = `Score: ${simScore}`;
      }

      // Disable all buttons
      const allBtns = simOptions.querySelectorAll('button');
      allBtns.forEach(b => b.disabled = true);

      // Auto-advance to next or finish after 1.5 seconds
      setTimeout(() => {
        simIndex++;
        if (simIndex < levelSims.length) {
          showSim(simIndex);
        } else {
          handleSimulationEnd(currentSimLevel, simScore, levelSims.length);
        }
      }, 1500);
    };

    simOptions.appendChild(btn);
  });

}


        function handleSimulationEnd(level, score, total) {
  const simScreen = document.getElementById('simulation-screen');
  const endScreen = document.getElementById('sim-end-screen');
  const endMessage = document.getElementById('sim-end-message');
  const endScore = document.getElementById('sim-end-score');
  const simMusic = document.getElementById('sim-music');
  const btnSimNext = document.getElementById('btn-sim-next');
  const btnSimRetry = document.getElementById('btn-sim-restart');
  const btnSimBack = document.getElementById('btn-sim-back');

  simScreen.classList.add('hidden');
  simMusic.pause();

  const perfectScore = score === total;
  const lastLevel = level === 'hard';

  if (perfectScore) {
    if (level === 'easy') unlockedLevels.medium = true;
    if (level === 'medium') unlockedLevels.hard = true;
    levelCongratsSfx.currentTime = 0;
    levelCongratsSfx.play();
    launchConfetti();
  } else {
    tryAgainSfx.currentTime = 0;
    tryAgainSfx.play();
  }

  // Set messages
  endMessage.textContent = perfectScore
    ? "🎯 Perfect! You completed the level flawlessly!"
    : "✅ Simulation Complete! Try again to improve.";

  endScore.textContent = `Score: ${score} of ${total}`;

  // Toggle buttons
  btnSimNext.style.display = (perfectScore && !lastLevel) ? 'inline-block' : 'none';
  btnSimRetry.style.display = perfectScore ? 'none' : 'inline-block';
  btnSimBack.style.display = 'inline-block';

  endScreen.classList.remove('hidden');

  saveSimulationResult(level, score, total);
}

      

  document.getElementById('sim-level-select').classList.add('hidden');
  simScreen.classList.remove('hidden');
  showSim(simIndex);
  simMusic.currentTime = 0;
  simMusic.play().catch(() => {});
}


  function showNotes(id) {
    const mod = modules[id];
    currentModuleId = id;
    notesTitle.textContent = mod.name;
    notesCont.innerHTML = `<p>${mod.description}</p><h3>Indicators</h3><ul>${mod.indicators.map(i => `<li>${i}</li>`).join('')}</ul><h3>Best Practices</h3><ol>${mod.bestPractices.map(p => `<li>${p}</li>`).join('')}</ol>`;
    selectionScr.classList.add('hidden');
    notesScr.classList.remove('hidden');
  }

window.saveResult = async function () {
  console.log("📤 Attempting to save result...");

  const {
    data: { session },
    error: sessionError
  } = await supabase.auth.getSession();

  const user = session?.user;
  console.log("🧑 User:", user);
  console.log("📦 Module:", currentModuleId, "| Level:", currentLevel, "| Score:", score);

  if (!user || !currentModuleId || !currentLevel || typeof score !== 'number') {
    console.warn("❌ saveResult skipped due to missing data");
    return;
  }

  const { error } = await supabase.from('leaderboard').upsert({
    user_id: user.id,
    module: currentModuleId,
    level: currentLevel,
    score: score
  }, { onConflict: ['user_id', 'module', 'level'] });

  if (error) {
    console.error("❌ Supabase error while saving score:", error.message);
  } else {
    console.log("✅ Score saved to Supabase!");
  }
};


window.saveSimulationResult = async function(level, score, total) {
  const { data: { session }, error: sessionError } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) return;

  const { error } = await supabase.from('leaderboard').upsert({
    user_id: user.id,
    module: 'simulation',
    level: level,
    score: score,
    type: 'simulation'
  }, {
    onConflict: ['user_id', 'module', 'level']
  });

  if (error) {
    console.error('❌ Supabase error while saving simulation score:', error.message);
  } else {
    console.log('✅ Simulation score saved!');
  }
};



async function showLeaderboard() {
  const { data, error } = await supabase
    .from('top_leaderboard')
    .select('*')
    .order('total_score', { ascending: false });

  if (error) {
    console.error('Failed to load leaderboard view:', error.message);
    alert('Could not load leaderboard.');
    return;
  }

  const body = document.getElementById('leaderboard-body');
  body.innerHTML = '';

  data.forEach((entry, i) => {
    const isCyberLord = i === 0;
    const cyberLordTag = isCyberLord ? `<span style="color: gold; font-weight: bold;"> 👑 Cyber Lord</span>` : '';
    
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${i + 1}</td>
      <td>${entry.email}${cyberLordTag}</td>
      <td>${entry.total_score}</td>
    `;
    body.appendChild(row);
  });

  welcomeScr.classList.add('hidden');
  document.getElementById('leaderboard-screen').classList.remove('hidden');
}


});

