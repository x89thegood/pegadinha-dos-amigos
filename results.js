(() => {
  const cfg = window.APP_CONFIG || {};
  const msg = document.querySelector("#message");
  const loginArea = document.querySelector("#login-area");
  const panel = document.querySelector("#panel");
  if (!window.supabase || !cfg.SUPABASE_URL || cfg.SUPABASE_URL.startsWith("COLE_") ||
      !cfg.SUPABASE_ANON_KEY || cfg.SUPABASE_ANON_KEY.startsWith("COLE_")) {
    msg.textContent = "Configure primeiro a URL e a chave anon/public em config.js.";
    return;
  }
  const db = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
  const loginForm = document.querySelector("#login-form");

  async function showPanel() {
    const { data: { session } } = await db.auth.getSession();
    const logged = !!session;
    loginArea.hidden = logged;
    panel.hidden = !logged;
    if (logged) await loadRows();
  }
  async function loadRows() {
    msg.textContent = "Carregando...";
    const { data, error } = await db.from("answers").select("id, participant_name, answer, created_at").order("created_at", {ascending:false}).limit(500);
    if (error) { msg.textContent = "Não foi possível carregar os resultados."; return; }
    const list = data || [];
    const yes = list.filter(x => x.answer === "Sim").length;
    const no = list.filter(x => x.answer === "Não").length;
    document.querySelector("#total").textContent = list.length;
    document.querySelector("#yes").textContent = yes;
    document.querySelector("#no").textContent = no;
    const tbody = document.querySelector("#rows");
    tbody.replaceChildren();
    list.forEach(item => {
      const tr = document.createElement("tr");
      const date = new Date(item.created_at).toLocaleString("pt-BR");
      [item.participant_name, item.answer, date].forEach(value => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    msg.textContent = `Mostrando até ${list.length} respostas mais recentes.`;
  }
  loginForm.addEventListener("submit", async e => {
    e.preventDefault(); msg.textContent = "Entrando...";
    const {error} = await db.auth.signInWithPassword({
      email: document.querySelector("#email").value,
      password: document.querySelector("#password").value
    });
    if (error) { msg.textContent = "Login não autorizado. Confira e-mail e senha."; return; }
    await showPanel();
  });
  document.querySelector("#refresh").addEventListener("click", loadRows);
  document.querySelector("#logout").addEventListener("click", async () => { await db.auth.signOut(); await showPanel(); });
  db.auth.onAuthStateChange(() => showPanel());
  showPanel();
})();
