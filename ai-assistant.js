
/* ==========================================
   IMRAN AI CYBER ASSISTANT V2
   Premium Bangla Demo Assistant
========================================== */

(() => {
  if (document.getElementById("imran-ai-btn")) return;

  const css = document.createElement("style");
  css.textContent = `
  #imran-ai-btn{
    position:fixed;right:20px;bottom:22px;z-index:99999;
    border:0;border-radius:50px;padding:14px 19px;
    background:linear-gradient(120deg,#00e5ff,#7554ff);
    color:#00101d;font-weight:900;font-size:14px;
    box-shadow:0 0 25px #00e5ff66;cursor:pointer;
  }
  #imran-ai-box{
    display:none;position:fixed;right:14px;bottom:85px;
    width:min(380px,calc(100vw - 28px));height:540px;
    max-height:calc(100dvh - 110px);
    z-index:99999;background:#071426;color:#fff;
    border:1px solid #00dfff;border-radius:19px;
    overflow:hidden;box-shadow:0 0 40px #00cfff35;
    font-family:Arial,sans-serif;
  }
  #imran-ai-head{
    padding:15px;background:linear-gradient(120deg,#063d55,#30205c);
    display:flex;justify-content:space-between;align-items:center;
  }
  #imran-ai-head strong{font-size:14px}
  #imran-ai-head small{display:block;color:#9cefff;font-size:10px;margin-top:5px}
  #imran-ai-close{
    border:0;background:transparent;color:white;
    font-size:25px;cursor:pointer;
  }
  #imran-ai-messages{
    height:330px;overflow-y:auto;padding:13px;
    display:flex;flex-direction:column;gap:11px;
  }
  .imran-msg{
    padding:11px 13px;border-radius:13px;
    max-width:88%;font-size:13px;line-height:1.65;
    white-space:pre-wrap;overflow-wrap:anywhere;
  }
  .imran-bot{background:#122c46;align-self:flex-start}
  .imran-user{background:#075b7b;align-self:flex-end}
  #imran-ai-suggestions{
    display:flex;gap:7px;overflow-x:auto;padding:0 12px 10px;
  }
  #imran-ai-suggestions button{
    white-space:nowrap;background:#102b43;color:#8fefff;
    border:1px solid #245675;border-radius:20px;
    padding:7px 10px;font-size:11px;cursor:pointer;
  }
  #imran-ai-form{
    display:flex;gap:7px;padding:10px;
    border-top:1px solid #25415b;
  }
  #imran-ai-input{
    flex:1;min-width:0;background:#10243a;color:white;
    border:1px solid #31516e;border-radius:10px;
    padding:12px;outline:none;font-size:13px;
  }
  #imran-ai-send,#imran-ai-mic{
    border:0;border-radius:10px;padding:0 12px;
    font-weight:bold;cursor:pointer;
  }
  #imran-ai-send{background:#00d9f5;color:#00121b}
  #imran-ai-mic{background:#25224c;color:#c6b7ff}
  #imran-ai-note{
    text-align:center;color:#7895ae;font-size:10px;padding:0 8px 9px;
  }
  `;
  document.head.appendChild(css);

  const launcher = document.createElement("button");
  launcher.id = "imran-ai-btn";
  launcher.textContent = "🤖 IMRAN AI";

  const panel = document.createElement("div");
  panel.id = "imran-ai-box";
  panel.innerHTML = `
    <div id="imran-ai-head">
      <div>
        <strong>🤖 IMRAN AI CYBER ASSISTANT</strong>
        <small>● DEMO MODE · BANGLA SUPPORT</small>
      </div>
      <button id="imran-ai-close" aria-label="Close">×</button>
    </div>
    <div id="imran-ai-messages" aria-live="polite">
      <div class="imran-msg imran-bot">আসসালামু আলাইকুম! 👋

আমি IMRAN AI Cyber Assistant।

Cyber Security সম্পর্কে প্রশ্ন করো। নিচের Suggested Questions থেকেও বেছে নিতে পারো।</div>
    </div>
    <div id="imran-ai-suggestions">
      <button data-q="Phishing কী?">🎣 Phishing</button>
      <button data-q="Strong Password কীভাবে বানাব?">🔐 Password</button>
      <button data-q="Ethical Hacking কী?">💻 Ethical Hacking</button>
      <button data-q="2FA কী?">🛡️ 2FA</button>
    </div>
    <form id="imran-ai-form">
      <button type="button" id="imran-ai-mic" title="Voice input">🎤</button>
      <input id="imran-ai-input" placeholder="প্রশ্ন লিখুন..." autocomplete="off">
      <button id="imran-ai-send" type="submit">➤</button>
    </form>
    <div id="imran-ai-note">Educational Demo · API ছাড়া চলে · আসল AI নয়</div>
  `;

  document.body.append(launcher, panel);

  const messages = panel.querySelector("#imran-ai-messages");
  const input = panel.querySelector("#imran-ai-input");

  launcher.addEventListener("click", () => {
    panel.style.display = panel.style.display === "block" ? "none" : "block";
  });

  panel.querySelector("#imran-ai-close").onclick = () => {
    panel.style.display = "none";
  };

  const database = [
    {
      keys: ["hello", "hi", "হ্যালো", "সালাম", "আসসালামু"],
      answer: "ওয়ালাইকুম আসসালাম! 👋\nআমি IMRAN AI। কী শিখতে চাও?"
    },
    {
      keys: ["phishing", "ফিশিং"],
      answer: "🎣 Phishing হলো প্রতারণার মাধ্যমে Password, OTP বা ব্যক্তিগত তথ্য চুরি করার চেষ্টা।\n\nনিরাপদ থাকার উপায়:\n১. অচেনা লিংকে ক্লিক করবে না।\n২. ওয়েবসাইটের ঠিকানা যাচাই করবে।\n৩. কখনো OTP শেয়ার করবে না।"
    },
    {
      keys: ["password", "পাসওয়ার্ড", "পাসওয়ার্ড"],
      answer: "🔐 Strong Password:\n\n১. কমপক্ষে ১২-১৬ অক্ষর ব্যবহার করো।\n২. বড় ও ছোট অক্ষর, সংখ্যা এবং Symbol রাখো।\n৩. প্রতিটি অ্যাকাউন্টে আলাদা Password ব্যবহার করো।\n৪. Password Manager ব্যবহার করতে পারো।"
    },
    {
      keys: ["ethical hacking", "hacking", "হ্যাকিং"],
      answer: "💻 Ethical Hacking হলো অনুমতি নিয়ে কোনো সিস্টেমের নিরাপত্তা পরীক্ষা করা।\n\nশেখার Roadmap:\n১. Computer Basics\n২. Networking\n৩. Linux\n৪. Programming\n৫. Web Security\n\nসবসময় অনুমোদিত Lab-এ Practice করবে।"
    },
    {
      keys: ["2fa", "two factor", "টু ফ্যাক্টর"],
      answer: "🛡️ 2FA মানে Two-Factor Authentication। Password-এর পাশাপাশি দ্বিতীয় একটি Verification লাগে। Authenticator App বা Passkey ব্যবহার করলে নিরাপত্তা বাড়তে পারে।"
    },
    {
      keys: ["malware", "ভাইরাস"],
      answer: "🦠 Malware হলো ক্ষতিকর Software। এটি তথ্য চুরি বা ডিভাইসের ক্ষতি করতে পারে। অচেনা ফাইল এড়িয়ে চলো এবং সফটওয়্যার আপডেট রাখো।"
    },
    {
      keys: ["ransomware"],
      answer: "🔒 Ransomware হলো এমন Malware যা ফাইল এনক্রিপ্ট করে মুক্তিপণ দাবি করতে পারে। নিয়মিত Backup রাখো এবং সন্দেহজনক Attachment খুলো না।"
    },
    {
      keys: ["wifi", "ওয়াইফাই"],
      answer: "📶 Wi-Fi নিরাপদ রাখার উপায়:\n১. WPA2/WPA3 ব্যবহার করো।\n২. Router Password পরিবর্তন করো।\n৩. Firmware আপডেট রাখো।\n৪. অচেনা Public Wi-Fi-তে সংবেদনশীল কাজ এড়িয়ে চলো।"
    },
    {
      keys: ["otp", "ওটিপি"],
      answer: "⚠️ OTP কখনো কারও সঙ্গে শেয়ার করবে না। ব্যাংক বা Support Agent পরিচয় দিলেও OTP চাইলে দেবে না।"
    },
    {
      keys: ["network", "নেটওয়ার্ক", "নেটওয়ার্ক"],
      answer: "🌐 Computer Networking হলো একাধিক ডিভাইসের মধ্যে তথ্য আদান-প্রদানের ব্যবস্থা। IP Address, DNS, Router, Switch এবং TCP/IP দিয়ে শেখা শুরু করো।"
    },
    {
      keys: ["sql injection"],
      answer: "🧩 SQL Injection হলো ইনপুট যাচাই ও Database Query নিরাপদভাবে তৈরি না করলে দেখা দিতে পারে এমন Web Security Vulnerability। প্রতিরোধে Parameterized Queries ও নিরাপদ Input Handling ব্যবহার করা হয়।"
    },
    {
      keys: ["contact", "যোগাযোগ"],
      answer: "🌐 IMRAN CYBER ACADEMY-এর Contact Section অথবা GitHub Repository দেখো।"
    }
  ];

  function addMessage(text, type) {
    const el = document.createElement("div");
    el.className = "imran-msg " + type;
    el.textContent = text;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  function answerQuestion(question) {
    const q = question.toLowerCase();

    for (const item of database) {
      if (item.keys.some(key => q.includes(key))) {
        return item.answer;
      }
    }

    return "🤖 দুঃখিত! এই প্রশ্নের উত্তর আমার Demo Knowledge Base-এ নেই।\n\nPhishing, Password, Ethical Hacking, Networking, Malware, 2FA বা OTP সম্পর্কে জিজ্ঞেস করতে পারো।\n\nএটি API-বিহীন Demo Assistant, পূর্ণ AI নয়।";
  }

  function sendQuestion(question) {
    const q = question.trim();
    if (!q) return;

    addMessage(q, "imran-user");
    input.value = "";

    setTimeout(() => {
      addMessage(answerQuestion(q), "imran-bot");
    }, 350);
  }

  panel.querySelector("#imran-ai-form").addEventListener("submit", e => {
    e.preventDefault();
    sendQuestion(input.value);
  });

  panel.querySelectorAll("#imran-ai-suggestions button").forEach(btn => {
    btn.addEventListener("click", () => sendQuestion(btn.dataset.q));
  });

  const mic = panel.querySelector("#imran-ai-mic");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    mic.addEventListener("click", () => {
      const recognition = new SpeechRecognition();
      recognition.lang = "bn-BD";
      recognition.onresult = event => {
        input.value = event.results[0][0].transcript;
        input.focus();
      };
      recognition.onerror = () => addMessage("Voice input কাজ করেনি। আবার চেষ্টা করো অথবা টাইপ করো।", "imran-bot");
      recognition.start();
    });
  } else {
    mic.disabled = true;
    mic.title = "এই Browser-এ Voice Input সমর্থিত নয়";
  }
})();
