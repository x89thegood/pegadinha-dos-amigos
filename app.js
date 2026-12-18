(() => {
  const form = document.querySelector("#name-form");
  const nameInput = document.querySelector("#name");
  const quiz = document.querySelector("#quiz");
  const hello = document.querySelector("#hello");
  const noButton = document.querySelector("#no-button");
  const area = document.querySelector("#button-area");
  const error = document.querySelector("#error");
  let participant = "";
  let client = null;
  let dodgeTimer = null;

  const cfg = window.APP_CONFIG || {};
  const configured = cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY &&
    !cfg.SUPABASE_URL.startsWith("COLE_") && !cfg.SUPABASE_ANON_KEY.startsWith("COLE_");
  if (configured && window.supabase) {
    client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    participant = nameInput.value.trim().replace(/\s+/g, " ");
    if (!participant) return;
    form.hidden = true;
    quiz.hidden = false;
    hello.textContent = `Boa sorte, ${participant}!`;
    startDodge();
  });

  function moveNoButton() {
    const areaRect = area.getBoundingClientRect();
    const btnRect = noButton.getBoundingClientRect();
    const maxX = Math.max(0, areaRect.width - btnRect.width);
    const maxY = 55;
    noButton.style.position = "absolute";
    noButton.style.left = `${Math.random() * maxX}px`;
    noButton.style.top = `${Math.random() * maxY}px`;
  }
  function startDodge() {
    dodgeTimer = setInterval(moveNoButton, 500);
    noButton.addEventListener("pointerenter", moveNoButton);
    noButton.addEventListener("touchstart", moveNoButton, {passive:true});
  }

  async function submitAnswer(answer) {
    clearInterval(dodgeTimer);
    document.querySelectorAll(".answer").forEach(b => b.disabled = true);
    error.textContent = "";
    if (!client) {
      error.textContent = "O site ainda não foi conectado ao Supabase. Configure config.js para registrar respostas.";
      document.querySelectorAll(".answer").forEach(b => b.disabled = false);
      startDodge();
      return;
    }
    const { error: insertError } = await client.from("answers").insert({
      participant_name: participant,
      answer
    });
    if (insertError) {
      error.textContent = "Não foi possível registrar agora. Tente novamente mais tarde.";
      document.querySelectorAll(".answer").forEach(b => b.disabled = false);
      startDodge();
      return;
    }
    quiz.hidden = true;
    document.querySelector("#thanks").hidden = false;
    document.querySelector("#thanks-message").textContent = `Valeu por participar, ${participant}!`;
  }

  document.querySelectorAll(".answer").forEach(button => {
    button.addEventListener("click", () => submitAnswer(button.dataset.answer));
  });
})();
