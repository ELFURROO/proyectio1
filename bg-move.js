// Opción JS de rebote (desactiva el @keyframes en CSS si usas esto)
const bg = document.querySelector('.bg-slide');
let posX = -6;
let dir = 1;
function animate(){
  posX += 0.02 * dir;   // velocidad
  if(posX >= 6 || posX <= -6) dir *= -1;
  bg.style.transform = `translateX(${posX}%)`;
  requestAnimationFrame(animate);
}
animate();
