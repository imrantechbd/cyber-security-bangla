/* =====================================
   IMRAN AI CYBER ASSISTANT
   Free Demo Version - No API Required
===================================== */

(function () {
  const style = document.createElement("style");
  style.textContent = `
    #imran-ai-btn {
      position:fixed; bottom:22px; right:20px; z-index:9999;
      background:linear-gradient(135deg,#00e5ff,#7655ff);
      color:#fff; border:0; border-radius:50px;
      padding:14px 20px; font-weight:800;
      cursor:pointer; box-shadow:0 0 25px #00d9ff88;
    }
    #imran-ai-box {
      display:none; position:fixed; bottom:85px; right:15px;
      width:min(350px,calc(100vw - 30px)); height:460px;
      background:#081426; color:#fff; border:1px solid #00d9ff;
      border-radius:18px; z-index:9999; overflow:hidden;
      box-shadow:0 0 30px #00d9ff44;
      font-family:Arial,sans-serif;
    }
    #imran-ai-head {
      padding:16px; background:linear-gradient(120deg,#073b56,#39236c);
      font-weight:bold; display:flex; justify-content:space-between;
    }
    #imran-ai-close {cursor:pointer;color:white;font-size:20px}
    #imran-ai-messages {
      height:325px; overflow-y:auto; padding:12px;
      display:flex; flex-direction:column; gap:10px;
    }
    .imran-msg {
      padding:10px 12px; border-radius:12px;
      max-width:88%; font-size:14px; line-height:1.5;
      white-space:pre-wrap;
    }
    .imran-bot {background:#142d48;align-self:flex-start}
    .imran-user {background:#075c80;align-self:flex-end}
    #imran-ai-form {
      display:flex; gap:7px; padding:10px;
      border-top:1px solid #24435d;
    }
    #imran-ai-input {
      flex:1; min-width:0; padding:11px;
      border:1px solid #31516e; border-radius:9px;
      background:#10243b;color:white;outline:none;
    }
    #imran-ai-send {
      border:0;border-radius:9px;padding:0 15px;
      background:#00c8ed;color:#00121c;font-weight:bold;
      cursor:pointer;
    }
    #imran-ai-note {
      font-size:10px;color:#9bb5c9;text-align:center;
      padding:0 8px 7px;
    }
  `;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.id = "imran-ai-btn";
  button.textContent = "🤖 Ask Imran AI";

  const box = document.createElement("div");
  box.id = "imran-ai-box";
  box.innerHTML = `
    <div id="imran-ai-head">
      <span>🤖 IMRAN AI CYBER ASSISTANT</span>
      <span id="imran-ai-close">×</span>
    </div>
    <div id="imran-ai-messages">
      <div class="imran-msg imran-bot">
        আসসালামু আলাইকুম! 👋
        আমি IMRAN AI Cyber Assistant।

        সাইবার সিকিউরিটি সম্পর্কে প্রশ্ন করো।
        যেমন: Phishing কী? অথবা Strong Password কীভাবে বানাব?
      </div>
    </div>
    <form id="imran-ai-form">
      <input id="imran-ai-input" placeholder="প্রশ্ন লিখুন..." autocomplete="off">
      <button id="imran-ai-send" type="submit">Send</button>
    </form>
    <div id="imran-ai-note">Free Demo • তথ্য যাচাই করে ব্যবহার করুন</div>
  `;

  document.body.append(button, box);

  const messages = box.querySelector("#imran-ai-messages");
  const input = box.querySelector("#imran-ai-input");

  button.onclick = () => {
    box.style.display = box.style.display === "block" ? "none" : "block";
  };

  box.querySelector("#imran-ai-close").onclick = () => {
    box.style.display = "none";
  };

  const knowledge = [
    {
      keys: ["hello", "hi", "হ্যালো", "আসসালামু", "সালাম"],
      answer: "ওয়ালাইকুম আসসালাম! 👋 আমি IMRAN AI। সাইবার সিকিউরিটি বিষয়ে কী জানতে চাও?"
    },
    {
      keys: ["phishing", "ফিশিং"],
      answer: "🎣 Phishing হলো প্রতারণার মাধ্যমে Password, OTP বা ব্যক্তিগত তথ্য হাতিয়ে নেওয়ার চেষ্টা। অচেনা লিংকে ক্লিক করবে না, URL যাচাই করবে এবং কখনো OTP শেয়ার করবে না।"
    },
    {
      keys: ["password", "পাসওয়ার্ড", "পাসওয়ার্ড"],
      answer: "🔐 Strong Password তৈরির নিয়ম:\n১. কমপক্ষে ১২-১৬ অক্ষর ব্যবহার করো।\n২. বড় হাতের ও ছোট হাতের অক্ষর, সংখ্যা ও Symbol রাখো।\n৩. প্রতিটি অ্যাকাউন্টে আলাদা Password ব্যবহার করো।\n৪. Password Manager ব্যবহার করতে পারো।"
    },
    {
      keys: ["hacking", "হ্যাকিং", "ethical hacking"],
      answer: "💻 Ethical Hacking হলো অনুমতি নিয়ে কোনো সিস্টেমের নিরাপত্তা পরীক্ষা করা। Networking, Linux, Programming এবং Web Security দিয়ে শেখা শুরু করো। অনুমতি ছাড়া কোনো সিস্টেম পরীক্ষা করবে না।"
    },
    {
      keys: ["malware", "ভাইরাস"],
      answer: "🦠 Malware হলো ক্ষতিকর Software। এটি তথ্য চুরি বা ডিভাইসের ক্ষতি করতে পারে। অচেনা ফাইল ডাউনলোড করবে না, সফটওয়্যার আপডেট রাখবে এবং বিশ্বস্ত Security Software ব্যবহার করবে।"
    },
    {
      keys: ["2fa", "two factor", "টু ফ্যাক্টর"],
      answer: "🛡️ Two-Factor Authentication (2FA) অ্যাকাউন্টে অতিরিক্ত নিরাপত্তা দেয়। সম্ভব হলে Authenticator App বা Passkey ব্যবহার করো।"
    },
    {
      keys: ["wifi", "ওয়াইফাই"],
      answer: "📶 Wi-Fi নিরাপদ রাখতে WPA2/WPA3 ব্যবহার করো, Router Password পরিবর্তন করো, Firmware আপডেট রাখো এবং অচেনা Public Wi-Fi-তে সংবেদনশীল কাজ এড়িয়ে চলো।"
    },
    {
      keys: ["otp", "ওটিপি"],
      answer: "⚠️ OTP কখনো কারও সঙ্গে শেয়ার করবে না। ব্যাংক, Facebook বা কোনো Support Agent পরিচয় দিলেও OTP চাইলে দেবে না।"
    },
    {
      keys: ["ransomware"],
      answer: "🔒 Ransomware হলো এমন Malware যা ফাইল লক বা এনক্রিপ্ট করে মুক্তিপণ দাবি করতে পারে। নিয়মিত Offline Backup রাখো, সফটওয়্যার আপডেট করো এবং সন্দেহজনক Attachment খুলো না।"
    },
    {
      keys: ["contact", "যোগাযোগ"],
      answer: "🌐 IMRAN CYBER ACADEMY-এর Contact অথবা About Section দেখো।"
    }
  ];

  function addMessage(text, type) {
    const message = document.createElement("div");
    message.className = "imran-msg " + type;
    message.textContent = text;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
  }

  function getAnswer(question) {
    const q = question.toLowerCase();

    for (const item of knowledge) {
      if (item.keys.some(key => q.includes(key))) {
        return item.answer;
      }
    }

    return "🤖 এই প্রশ্নের উত্তর আমার Demo Knowledge Base-এ নেই।\n\nতুমি Phishing, Password, Ethical Hacking, Malware, 2FA, Wi-Fi অথবা OTP সম্পর্কে প্রশ্ন করতে পারো।\n\nএটি API-বিহীন Demo Assistant, পূর্ণ AI নয়।";
  }

  box.querySelector("#imran-ai-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const question = input.value.trim();
    if (!question) return;

    addMessage(question, "imran-user");
    input.value = "";

    setTimeout(() => {
      addMessage(getAnswer(question), "imran-bot");
    }, 350);
  });
})();
