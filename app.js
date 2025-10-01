/* app.js
  Lógica simple de registro/inicio de sesión usando localStorage.
  No es seguro para producción. Al desplegar en web real, reemplazar con backend y hashing.
*/

/* UTILIDADES (localStorage) */
const USERS_KEY = 'aggretsuko_users_v1';
const SESSION_KEY = 'aggretsuko_session_v1';

function getUsers(){
  try{
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch(e){ return [] }
}
function saveUsers(u){ localStorage.setItem(USERS_KEY, JSON.stringify(u)); }

function createUser({username,email,password}){
  const users = getUsers();
  // simple uniqueness check
  if(users.some(x => x.username === username || x.email === email)) {
    throw new Error('Usuario o correo ya registrado');
  }
  users.push({ username, email, password });
  saveUsers(users);
}

function loginWith(identificador, password){
  const users = getUsers();
  return users.find(u => (u.username === identificador || u.email === identificador) && u.password === password) || null;
}

function setSession(user){
  localStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username, email: user.email }));
}
function getSession(){
  try{ return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch(e){ return null }
}
function clearSession(){ localStorage.removeItem(SESSION_KEY); }

/* UI: Landing modals */
document.addEventListener('DOMContentLoaded', ()=> {
  // landing buttons
  const openRegBtn = document.getElementById('open-register');
  const openLoginBtn = document.getElementById('open-login');
  const modalRegister = document.getElementById('modal-register');
  const modalLogin = document.getElementById('modal-login');
  const closeReg = document.getElementById('close-register');
  const closeLogin = document.getElementById('close-login');

  if(openRegBtn) openRegBtn.addEventListener('click', ()=> modalRegister.setAttribute('aria-hidden','false'));
  if(openLoginBtn) openLoginBtn.addEventListener('click', ()=> modalLogin.setAttribute('aria-hidden','false'));
  if(closeReg) closeReg.addEventListener('click', ()=> modalRegister.setAttribute('aria-hidden','true'));
  if(closeLogin) closeLogin.addEventListener('click', ()=> modalLogin.setAttribute('aria-hidden','true'));

  // handle register
  const formRegister = document.getElementById('form-register');
  if(formRegister){
    formRegister.addEventListener('submit', (e)=>{
      e.preventDefault();
      const username = document.getElementById('reg-username').value.trim();
      const email = document.getElementById('reg-email').value.trim().toLowerCase();
      const password = document.getElementById('reg-password').value;
      try{
        if(!username || !email || !password) throw new Error('Completa todos los campos');
        createUser({username,email,password});
        alert('Cuenta creada correctamente. Ahora puedes iniciar sesión.');
        modalRegister.setAttribute('aria-hidden','true');
      }catch(err){
        alert(err.message);
      }
    });
  }

  // handle login
  const formLogin = document.getElementById('form-login');
  if(formLogin){
    formLogin.addEventListener('submit', (e)=>{
      e.preventDefault();
      const ident = document.getElementById('login-user').value.trim();
      const pass = document.getElementById('login-pass').value;
      const user = loginWith(ident, pass);
      if(user){
        setSession(user);
        // redirigir a main
        window.location.href = 'main.html';
      } else {
        alert('Usuario o contraseña inválidos.');
      }
    });
  }

  // If on main.html, update sidebar username and logout behavior
  const session = getSession();
  if(session){
    const sideName = document.getElementById('sidebar-username');
    if(sideName) sideName.textContent = session.username;
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if(logoutBtn){
    logoutBtn.addEventListener('click', ()=>{
      clearSession();
      window.location.href = 'index.html';
    });
  }

  // If page is main.html but no session -> redirect to index
  if(window.location.pathname.endsWith('main.html') || window.location.href.endsWith('/main.html')){
    if(!getSession()){
      // no session, redirigir a inicio
      window.location.href = 'index.html';
    }
  }
});
