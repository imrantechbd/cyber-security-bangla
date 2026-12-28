/* =================================================
   IMRAN AI CYBER ASSISTANT
   Premium Neon Glass | Bangla + English Demo
   ================================================= */

(() => {
  if (document.getElementById("imran-ai-btn")) return;

  const style = document.createElement("style");

  style.textContent = `
  #imran-ai-btn,
  #imran-ai-box,
  #imran-ai-box * {
    box-sizing: border-box;
  }

  #imran-ai-btn {
    position: fixed;
    right: 18px;
    bottom: 20px;
    z-index: 99999;
    border: 1px solid #6eeeff;
    border-radius: 40px;
    padding: 14px 20px;
    background: linear-gradient(120deg,#00e5ff,#7962ff);
    color: #061323;
    font-weight: 900;
    font-size: 14px;
    box-shadow: 0 0 25px #00e5ff55;
    cursor: pointer;
  }

  #imran-ai-box {
    display: none;
    flex-direction: column;
    position: fixed;
    right: 14px;
    bottom: 85px;
    width: min(410px,calc(100vw - 28px));
    height: min(650px,calc(100dvh - 110px));
    min-height: 350px;
    z-index: 99999;
    background: #071426;
    color: #f3f8ff;
    border: 1px solid #32dcff;
    border-radius: 22px;
    overflow: hidden;
    box-shadow: 0 0 45px #00cfff30;
    font-family: Arial,sans-serif;
  }

  #imran-ai-head {
    flex-shrink: 0;
    padding: 16px;
    background: linear-gradient(120deg,#073c55,#29205a);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid #ffffff18;
  }

  #imran-ai-head strong {
    font-size: 15px;
    letter-spacing: .2px;
  }

  #imran-ai-head small {
    display: block;
    color: #9cefff;
    font-size: 11px;
    margin-top: 5px;
  }

  #imran-ai-head-actions {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  #imran-ai-head button {
    border: 0;
    background: #ffffff12;
    color: white;
    border-radius: 9px;
    padding: 5px 9px;
    font-size: 19px;
    cursor: pointer;
  }

  #imran-ai-messages {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: #245675 transparent;
  }

  .imran-msg {
    padding: 12px 14px;
    border-radius: 15px;
    max-width: 91%;
    font-size: 14px;
    line-height: 1.75;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    animation: imranAppear .2s ease;
  }

  @keyframes imranAppear {
    from {opacity:0;transform:translateY(5px)}
    to {opacity:1;transform:translateY(0)}
  }

  .imran-bot {
    background: linear-gradient(135deg,#132e4a,#172744);
    align-self: flex-start;
    border: 1px solid #244766;
    border-bottom-left-radius: 4px;
  }

  .imran-user {
    background: linear-gradient(120deg,#075b7b,#164a7d);
    align-self: flex-end;
    border: 1px solid #2182a3;
    border-bottom-right-radius: 4px;
  }

  .imran-typing {
    color: #8fefff;
    font-size: 12px;
    padding: 5px 12px;
  }

  #imran-ai-welcome {
    text-align: center;
    padding: 12px 8px 3px;
    color: #8fa9c5;
    font-size: 11px;
  }

  #imran-ai-suggestions {
    flex-shrink: 0;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 11px 12px;
    border-top: 1px solid #19334d;
    scrollbar-width: thin;
  }

  #imran-ai-suggestions button {
    white-space: nowrap;
    background: #102b43;
    color: #9cefff;
    border: 1px solid #245675;
    border-radius: 20px;
    padding: 9px 12px;
    font-size: 12px;
    cursor: pointer;
  }

  #imran-ai-suggestions button:active {
    background: #15516a;
  }

  #imran-ai-form {
    flex-shrink: 0;
    display: flex;
    gap: 7px;
    padding: 11px;
    background: #091a2d;
    border-top: 1px solid #25415b;
  }

  #imran-ai-input {
    flex: 1;
    min-width: 0;
    background: #10243a;
    color: white;
    border: 1px solid #31516e;
    border-radius: 11px;
    padding: 12px;
    outline: none;
    font-size: 14px;
  }

  #imran-ai-input:focus {
    border-color: #00dfff;
    box-shadow: 0 0 10px #00dfff22;
  }

  #imran-ai-input::placeholder {
    color: #8499ae;
  }

  #imran-ai-send,
  #imran-ai-mic {
    flex-shrink: 0;
    border: 0;
    border-radius: 11px;
    padding: 0 13px;
    font-size: 18px;
    cursor: pointer;
  }

  #imran-ai-send {
    background: linear-gradient(120deg,#00d9f5,#48a9ff);
    color: #00121b;
    font-weight: bold;
  }

  #imran-ai-mic {
    background: #25224c;
    color: #c6b7ff;
  }

  #imran-ai-note {
    flex-shrink: 0;
    text-align: center;
    color: #7895ae;
    font-size: 10px;
    padding: 0 8px 10px;
  }

  @media(max-width:480px) {
    #imran-ai-box {
      right: 8px;
      bottom: 76px;
      width: calc(100vw - 16px);
      height: min(650px,calc(100dvh - 95px));
      border-radius: 18px;
    }

    #imran-ai-btn {
      right: 12px;
      bottom: 12px;
    }

    #imran-ai-head {
      padding: 13px;
    }

    #imran-ai-head strong {
      font-size: 13px;
    }

    .imran-msg {
      font-size: 13px;
    }
  }

  @media(prefers-reduced-motion:reduce) {
    .imran-msg {
      animation: none;
    }
  }
  `;

  document.head.appendChild(style);

  // Launcher button
  const launcher = document.createElement("button");
  launcher.id = "imran-ai-btn";
  launcher.textContent = "🤖 IMRAN AI";
  launcher.setAttribute("aria-label","Open IMRAN AI Assistant");

  // Chat window
  const panel = document.createElement("div");
  panel.id = "imran-ai-box";

  panel.innerHTML = `
    <div id="imran-ai-head">
      <div>
        <strong>🤖 IMRAN AI CYBER ASSISTANT</strong>
        <small>● EDUCATIONAL DEMO · BANGLA SUPPORT</small>
      </div>

      <div id="imran-ai-head-actions">
        <button id="imran-ai-clear" type="button"
          title="Clear Chat" aria-label="Clear chat">↻</button>
        <button id="imran-ai-close" type="button"
          title="Close" aria-label="Close">×</button>
      </div>
    </div>

    <div id="imran-ai-messages" aria-live="polite">
      <div id="imran-ai-welcome">
        ✦ WELCOME TO IMRAN CYBER ACADEMY ✦
      </div>

      <div class="imran-msg imran-bot">
আসসালামু আলাইকুম! 👋

আমি IMRAN AI Cyber Assistant।

Cyber Security, Networking এবং Digital Safety সম্পর্কে প্রশ্ন করো।

নিচের Suggested Questions থেকেও বেছে নিতে পারো। 😊
      </div>
    </div>

    <div id="imran-ai-suggestions">
      <button type="button" data-q="Phishing কী?">🎣 Phishing</button>
      <button type="button" data-q="Strong Password কীভাবে বানাব?">🔐 Password</button>
      <button type="button" data-q="Ethical Hacking কী?">💻 Ethical Hacking</button>
      <button type="button" data-q="2FA কী?">🛡️ 2FA</button>
      <button type="button" data-q="Malware কী?">🦠 Malware</button>
      <button type="button" data-q="Networking কী?">🌐 Networking</button>
      <button type="button" data-q="Ransomware কী?">🔒 Ransomware</button>
    </div>

    <form id="imran-ai-form">
      <button type="button" id="imran-ai-mic"
        title="Voice input" aria-label="Voice input">🎤</button>

      <input id="imran-ai-input"
        placeholder="প্রশ্ন লিখুন..."
        autocomplete="off"
        aria-label="Write your question">

      <button id="imran-ai-send" type="submit"
        aria-label="Send message">➤</button>
    </form>

    <div id="imran-ai-note">
      Educational Demo · API ছাড়া চলে · আসল AI নয়
    </div>
  `;

  document.body.append(launcher,panel);

  const messages = panel.querySelector("#imran-ai-messages");
  const input = panel.querySelector("#imran-ai-input");

  // Open and close
  function openPanel() {
    panel.style.display = "flex";
    launcher.style.display = "none";
    input.focus();
  }

  function closePanel() {
    panel.style.display = "none";
    launcher.style.display = "block";
  }

  launcher.addEventListener("click",openPanel);

  panel.querySelector("#imran-ai-close")
    .addEventListener("click",closePanel);

  // Knowledge database
  const database = [
    {
      keys:["phishing","ফিশিং"],
      answer:`🎣 PHISHING কী?

Phishing হলো প্রতারণার মাধ্যমে Password, OTP বা ব্যক্তিগত তথ্য চুরি করার চেষ্টা।

নিরাপদ থাকার উপায়:
১. অচেনা লিংকে ক্লিক করবে না।
২. ওয়েবসাইটের ঠিকানা যাচাই করবে।
৩. কখনো OTP শেয়ার করবে না।
৪. সন্দেহজনক ইমেইল এড়িয়ে চলবে।`
    },

    {
      keys:["ethical hacking","ইথিক্যাল হ্যাকিং"],
      answer:`💻 ETHICAL HACKING কী?

অনুমতি নিয়ে কোনো সিস্টেমের নিরাপত্তা পরীক্ষা করাকে Ethical Hacking বলে।

শেখার Roadmap:
১. Computer Basics
২. Networking
৩. Linux
৪. Programming
৫. Web Security

সবসময় অনুমোদিত Lab-এ অনুশীলন করবে।`
    },

    {
      keys:["password","পাসওয়ার্ড","পাসওয়ার্ড"],
      answer:`🔐 STRONG PASSWORD

১. কমপক্ষে ১২-১৬ অক্ষর ব্যবহার করো।
২. বড় ও ছোট অক্ষর, সংখ্যা ও Symbol রাখো।
৩. প্রতিটি অ্যাকাউন্টে আলাদা Password ব্যবহার করো।
৪. Password Manager ব্যবহার করতে পারো।
৫. Password কারও সঙ্গে শেয়ার করবে না।`
    },

    {
      keys:["2fa","two factor","টু ফ্যাক্টর"],
      answer:`🛡️ TWO-FACTOR AUTHENTICATION

2FA মানে Two-Factor Authentication।

Password-এর পাশাপাশি দ্বিতীয় একটি Verification লাগে।

Authenticator App বা Passkey ব্যবহার করলে অ্যাকাউন্টের নিরাপত্তা বাড়তে পারে।`
    },

    {
      keys:["malware","ভাইরাস"],
      answer:`🦠 MALWARE কী?

Malware হলো ক্ষতিকর Software।

এটি তথ্য চুরি বা ডিভাইসের ক্ষতি করতে পারে।

নিরাপদ থাকার উপায়:
১. অচেনা ফাইল ডাউনলোড করবে না।
২. সফটওয়্যার আপডেট রাখবে।
৩. নির্ভরযোগ্য Security Software ব্যবহার করবে।`
    },

    {
      keys:["ransomware"],
      answer:`🔒 RANSOMWARE কী?

Ransomware হলো এমন Malware যা ফাইল এনক্রিপ্ট করে মুক্তিপণ দাবি করতে পারে।

নিরাপদ থাকার উপায়:
১. নিয়মিত Backup রাখো।
২. সন্দেহজনক Attachment খুলবে না।
৩. সফটওয়্যার আপডেট রাখো।`
    },

    {
      keys:["networking","network","নেটওয়ার্ক","নেটওয়ার্ক"],
      answer:`🌐 NETWORKING কী?

Computer Networking হলো একাধিক ডিভাইসের মধ্যে তথ্য আদান-প্রদানের ব্যবস্থা।

শেখার বিষয়:
১. IP Address
২. DNS
৩. Router ও Switch
৪. TCP/IP
৫. Network Security`
    },

    {
      keys:["wifi","ওয়াইফাই"],
      answer:`📶 WI-FI SECURITY

১. WPA2 বা WPA3 ব্যবহার করো।
২. Router Password পরিবর্তন করো।
৩. Firmware আপডেট রাখো।
৪. অচেনা Public Wi-Fi-তে সংবেদনশীল কাজ এড়িয়ে চলো।`
    },

    {
      keys:["otp","ওটিপি"],
      answer:`⚠️ OTP SECURITY

OTP কখনো কারও সঙ্গে শেয়ার করবে না।

ব্যাংক বা Support Agent পরিচয় দিলেও OTP চাইলে দেবে না।

সন্দেহজনক Login Alert পেলে দ্রুত নিজের অ্যাকাউন্ট সুরক্ষিত করো।`
    },

    {
      keys:["sql injection"],
      answer:`🧩 SQL INJECTION কী?

SQL Injection হলো একটি Web Security Vulnerability।

প্রতিরোধে:
১. Parameterized Queries ব্যবহার করো।
২. Input নিরাপদভাবে যাচাই করো।
৩. Database Permission সীমিত রাখো।`
    },

    {
      keys:["firewall"],
      answer:`🔥 FIREWALL কী?

Firewall হলো Network Security ব্যবস্থা যা নির্ধারিত নিয়ম অনুযায়ী Network Traffic নিয়ন্ত্রণ করে।

এটি অনাকাঙ্ক্ষিত সংযোগ প্রতিরোধে সাহায্য করতে পারে।`
    },

    {
      keys:["vpn"],
      answer:`🌍 VPN কী?

VPN মানে Virtual Private Network।

এটি ডিভাইস ও VPN সার্ভারের মধ্যে এনক্রিপ্টেড সংযোগ তৈরি করতে পারে।

তবে VPN ব্যবহার করলেই সব ধরনের অনলাইন ঝুঁকি দূর হয় না।`
    },

    {
      keys:["linux"],
      answer:`🐧 LINUX কী?

Linux হলো একটি Open-source Operating System Kernel।

Cyber Security শেখার জন্য Linux-এর কিছু গুরুত্বপূর্ণ বিষয়:
১. Terminal
২. File System
৩. User Permission
৪. Basic Commands
৫. Networking Tools`
    },

    {
      keys:["career","ক্যারিয়ার"],
      answer:`🚀 CYBER SECURITY CAREER

শেখার ধাপ:
১. Computer Basics
২. Networking
৩. Linux
৪. Programming
৫. Web Security
৬. Practical Lab
৭. Portfolio তৈরি

ধৈর্য ধরে নিয়মিত শেখা গুরুত্বপূর্ণ।`
    },

    {
      keys:["hello","হ্যালো","সালাম","আসসালামু"],
      answer:`ওয়ালাইকুম আসসালাম! 👋

আমি IMRAN AI। কী শিখতে চাও?

Phishing, Password, Ethical Hacking, Networking অথবা Digital Safety সম্পর্কে প্রশ্ন করতে পারো।`
    }
  ];

  // Safe message rendering
  function addMessage(text,type) {
    const element = document.createElement("div");
    element.className = "imran-msg " + type;
    element.textContent = text;
    messages.appendChild(element);
    messages.scrollTop = messages.scrollHeight;
  }

  // Match short greetings as complete messages only
  function answerQuestion(question) {
    const q = question.toLowerCase().trim();

    if (/^(hi|hey|hello|হাই)$/.test(q)) {
      return database[database.length - 1].answer;
    }

    for (const item of database) {
      if (item.keys.some(key => q.includes(key))) {
        return item.answer;
      }
    }

    return `🤖 দুঃখিত! এই প্রশ্নের উত্তর আমার Demo Knowledge Base-এ নেই।

তুমি এসব বিষয়ে প্রশ্ন করতে পারো:

🎣 Phishing
🔐 Password
💻 Ethical Hacking
🛡️ 2FA
🦠 Malware
🌐 Networking
🔒 Ransomware
🔥 Firewall
🌍 VPN
🐧 Linux

এটি API-বিহীন Demo Assistant, পূর্ণ AI নয়।`;
  }

  // Send message
  function sendQuestion(question) {
    const q = question.trim();

    if (!q) return;

    addMessage(q,"imran-user");
    input.value = "";

    const typing = document.createElement("div");
    typing.className = "imran-typing";
    typing.textContent = "IMRAN AI উত্তর তৈরি করছে...";
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;

    setTimeout(() => {
      typing.remove();
      addMessage(answerQuestion(q),"imran-bot");
    },550);
  }

  panel.querySelector("#imran-ai-form")
    .addEventListener("submit",event => {
      event.preventDefault();
      sendQuestion(input.value);
    });

  // Suggested questions
  panel.querySelectorAll("#imran-ai-suggestions button")
    .forEach(button => {
      button.addEventListener("click",() => {
        sendQuestion(button.dataset.q);
      });
    });

  // Clear chat
  panel.querySelector("#imran-ai-clear")
    .addEventListener("click",() => {
      messages.innerHTML = "";

      const welcome = document.createElement("div");
      welcome.id = "imran-ai-welcome";
      welcome.textContent = "✦ NEW CHAT · IMRAN CYBER ACADEMY ✦";

      messages.appendChild(welcome);

      addMessage(
        "আবার স্বাগতম! 👋\\nকী শিখতে চাও? প্রশ্ন করো।",
        "imran-bot"
      );
    });

  // Voice input
  const mic = panel.querySelector("#imran-ai-mic");

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    mic.addEventListener("click",() => {
      const recognition = new SpeechRecognition();

      recognition.lang = "bn-BD";
      recognition.interimResults = false;

      recognition.onresult = event => {
        input.value = event.results[0][0].transcript;
        input.focus();
      };

      recognition.onerror = () => {
        addMessage(
          "Voice input কাজ করেনি। আবার চেষ্টা করো অথবা টাইপ করো।",
          "imran-bot"
        );
      };

      recognition.start();
    });
  } else {
    mic.disabled = true;
    mic.title = "এই Browser-এ Voice Input সমর্থিত নয়";
  }

})();
