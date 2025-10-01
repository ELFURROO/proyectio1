const CHAT_KEY = 'aggretsuko_chat_v1';
function getMessages(){ return JSON.parse(localStorage.getItem(CHAT_KEY)||'[]'); }
function saveMessages(m){ localStorage.setItem(CHAT_KEY, JSON.stringify(m)); }

const box = document.getElementById('chat-box');

function render(){
  const currentUser = (getSession() || {username:'Anon'}).username;
  box.innerHTML = '';
  getMessages().forEach((m,i)=>{
    const div = document.createElement('div');
    div.className = 'chat-msg';

    // --- nombre con color: el usuario logueado se ve de un color especial SOLO para él
    const userColor = m.user === currentUser ? 'var(--accent-yellow)' : 'var(--muted)';

    let content = '';
    if(m.deleted){
      content = `<em>${m.user} - ha eliminado un mensaje</em>`;
    } else if(m.isSticker){
      content = `<strong style="color:${userColor}">${m.user}:</strong> <img src="${m.text}" class="chat-sticker">`;
    } else {
      content = `<strong style="color:${userColor}">${m.user}:</strong> ${m.text}`;
    }

    // botón eliminar SOLO si el mensaje es del usuario logueado y no está eliminado
    if(m.user === currentUser && !m.deleted){
      content += `<button class="delete-btn" data-idx="${i}">🗑</button>`;
    }

    div.innerHTML = content;
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;

  // asignar evento a cada botón de eliminar
  document.querySelectorAll('.delete-btn').forEach(btn=>{
    btn.onclick = ()=>{
      const idx = btn.getAttribute('data-idx');
      const msgs = getMessages();
      msgs[idx].deleted = true;
      saveMessages(msgs);
      render();
    };
  });
}
render();

function send(){
  const input = document.getElementById('chat-message');
  const txt = input.value.trim();
  if(!txt) return;
  const user = (getSession() || {username:'Anon'}).username;
  const msgs = getMessages();
  msgs.push({ user, text: txt });
  saveMessages(msgs);
  input.value = '';
  render();
}

document.getElementById('send-btn').onclick = send;
document.getElementById('chat-message').addEventListener('keydown', e=>{
  if(e.key==='Enter') send();
});

/* =======  STICKERS  ======= */
const stickerPanel = document.getElementById('sticker-panel');
const stickers = ['1.png','2.png','3.png','4.png','5.png'];

stickers.forEach(name => {
  const img = document.createElement('img');
  img.src = `assets/stickers/${name}`;
  img.alt = name;
  img.style.width = '60px';
  img.style.height = '60px';
  img.style.cursor = 'pointer';
  img.addEventListener('click', () => {
    const user = (getSession() || {username:'Anon'}).username;
    const msgs = getMessages();
    msgs.push({ user, text: `assets/stickers/${name}`, isSticker: true });
    saveMessages(msgs);
    render();
    stickerPanel.classList.add('hidden');
  });
  stickerPanel.appendChild(img);
});

document.getElementById('sticker-btn').onclick = () => {
  stickerPanel.classList.toggle('hidden');
};
