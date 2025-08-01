function checkBurnout() {
  const form = document.forms["burnoutForm"];
  let score = 0;

  for (let i = 0; i < 5; i++) {
    score += parseInt(form[i].value);
  }

  let resultText = "";
  let tips = "";

  if (score <= 3) {
    resultText = "✅ You're doing well this week — Low Risk";
    tips = `
      <ul>
        <li>Keep up the balance. You're managing your energy wisely.</li>
        <li>Log this week as a healthy checkpoint.</li>
        <li>Don’t forget to reward yourself — even for “normal” weeks.</li>
      </ul>
    `;
  } else if (score <= 6) {
    resultText = "⚠️ Some early signs of burnout";
    tips = `
      <ul>
        <li>Lighten your load next week, if you can.</li>
        <li>Rebuild with small pleasures: music, sunlight, sleep.</li>
        <li>Try journaling what drained you — awareness is power.</li>
      </ul>
    `;
  } else {
    resultText = "🔥 You're likely close to burnout";
    tips = `
      <ul>
        <li>This isn’t weakness — it’s your body asking for help.</li>
        <li>Take a full rest day if possible. No guilt.</li>
        <li>Talk to someone. Rest like it’s your job — because it is right now.</li>
      </ul>
    `;
  }

  document.getElementById("result").innerHTML = `
    <h3>${resultText}</h3>
    <div>${tips}</div>
  `;
}
