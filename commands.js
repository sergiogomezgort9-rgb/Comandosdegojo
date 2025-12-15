const data = {
  general: [
    ["#menu", "Muestra el menú principal"],
    ["#ping", "Estado del bot"],
    ["#canal", "Canal oficial del bot"]
  ],
  admin: [
    ["#antilink on/off", "Activa o desactiva antilink"],
    ["#welcome on/off", "Bienvenida y despedida"],
    ["#bot enable/disable", "Activa el bot en el grupo"]
  ],
  juegos: [
    ["#gacha", "Obtén un personaje"],
    ["#fight", "Pelea con otro usuario"],
    ["#rank", "Ranking de jugadores"]
  ],
  nsfw: [
    ["#nsfw on/off", "Activa NSFW"],
    ["#hentai", "Imagen NSFW"]
  ]
};

for (const cat in data) {
  const box = document.getElementById(cat);
  data[cat].forEach(c => {
    const div = document.createElement("div");
    div.className = "cmd";
    div.innerHTML = `<span>${c[0]}</span><br>${c[1]}`;
    box.appendChild(div);
  });
}