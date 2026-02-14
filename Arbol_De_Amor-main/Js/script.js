//© Zero - Código libre no comercial


// Cargar el SVG y animar los corazones
fetch('Img/treelove.svg')
  .then(res => res.text())
  .then(svgText => {
    const container = document.getElementById('tree-container');
    container.innerHTML = svgText;
    const svg = container.querySelector('svg');
    if (!svg) return;

    // Animación de "dibujo" para todos los paths
    const allPaths = Array.from(svg.querySelectorAll('path'));
    allPaths.forEach(path => {
      path.style.stroke = '#222';
      path.style.strokeWidth = '2.5';
      path.style.fillOpacity = '0';
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = 'none';
    });

    // Forzar reflow y luego animar
    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition = `stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.08}s, fill-opacity 0.5s ${0.9 + i * 0.08}s`;
        path.style.strokeDashoffset = 0;
        setTimeout(() => {
          path.style.fillOpacity = '1';
          path.style.stroke = '';
          path.style.strokeWidth = '';
        }, 1200 + i * 80);
      });

      // Después de la animación de dibujo, mueve y agranda el SVG
      const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;
      setTimeout(() => {
        svg.classList.add('move-and-scale');
        // Mostrar texto con efecto typing
        setTimeout(() => {
          showDedicationText();
          // Mostrar petalos flotando
          startFloatingObjects();
          // Mostrar cuenta regresiva
          showCountdown();
          // Iniciar música de fondo
          playBackgroundMusic();
        }, 1200); //Tiempo para agrandar el SVG
      }, totalDuration);
    }, 50);

    // Selecciona los corazones (formas rojas)
    const heartPaths = allPaths.filter(el => {
      const style = el.getAttribute('style') || '';
      return style.includes('#FC6F58') || style.includes('#C1321F');
    });
    heartPaths.forEach(path => {
      path.classList.add('animated-heart');
    });
  });

// Efecto máquina de escribir para el texto de dedicatoria (seguidores)
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() { //seguidores
  let text = getURLParam('text');
  if (!text) {
    text = `Llegaste a mi vida de la nada, por medio de un grupo de Hokcito, uno de nuestros juegos favoritos. \n\n Nunca imaginé que ese pequeño momento lo cambiaría todo. Tu forma de ser me cautivó: atrevido, interesante, ardiente. Poco a poco me fui enamorando de ti a tal punto que ahora ya no puedo imaginar una vida en la que no estoy a tu lado. \n\n A pesar de la enorme distancia entre tu y yo, contigo me siento protegido y en mi lugar seguro. \n\n Solo puedo agradecer a Dios por cruzarme con un hombre tan hermoso, atento y que me ama con locura. Y gracias a ti, por acompañarme, comprenderme y llenar mis días con mucho amor. \n\n Te amo mucho, Jhonnier. Siempre serás mi niño hermoso. ¡Feliz San Valentín, mi amorcito bello!`;  } else {
    text = decodeURIComponent(text).replace(/\\n/g, '\n');
  }
  const container = document.getElementById('dedication-text');
  container.classList.add('typing');
  let i = 0;
  function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === '\n' ? 350 : 45);
    } else {
      // Al terminar el typing, mostrar la firma animada
      setTimeout(showSignature, 600);
    }
  }
  type();
}

// Firma manuscrita animada
function showSignature() {
  // Cambia para buscar la firma dentro del contenedor de dedicatoria
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }
  let firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : "Con mucho amor, Axell.";
  signature.classList.add('visible');
}



// Controlador de objetos flotantes
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;
  function spawn() {
    let el = document.createElement('div');
    el.className = 'floating-petal';
    // Posición inicial
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    el.style.opacity = 0.7 + Math.random() * 0.3;
    container.appendChild(el);

    // Animación flotante
    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;
    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh) scale(${0.8 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0.2;
    }, 30);

    // Eliminar después de animar
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration + 2000);

    // Generar más objetos
    if (count++ < 32) setTimeout(spawn, 350 + Math.random() * 500);
    else setTimeout(spawn, 1200 + Math.random() * 1200);
  }
  spawn();
}

// Cuenta regresiva o fecha especial
function showCountdown() {
  const container = document.getElementById('countdown');
  let startParam = getURLParam('start');
  let eventParam = getURLParam('event');
  let startDate = startParam ? new Date(startParam + 'T00:00:00') : new Date('2025-08-09T00:00:00'); 
  let eventDate = eventParam ? new Date(eventParam + 'T00:00:00') : new Date('2026-08-09T00:00:00');

  function update() {
    const now = new Date();
    let diff = now - startDate;
    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let eventDiff = eventDate - now;
    let eventDays = Math.max(0, Math.floor(eventDiff / (1000 * 60 * 60 * 24)));
    let eventHours = Math.max(0, Math.floor((eventDiff / (1000 * 60 * 60)) % 24));
    let eventMinutes = Math.max(0, Math.floor((eventDiff / (1000 * 60)) % 60));
    let eventSeconds = Math.max(0, Math.floor((eventDiff / 1000) % 60));

    container.innerHTML =
      `Llevamos juntos: <b>${days}</b> días<br>` +
      `Nuestro aniversario: <b>${eventDays}d ${eventHours}h ${eventMinutes}m ${eventSeconds}s</b>`;
    container.classList.add('visible');
  }
  update();
  setInterval(update, 1000);
}

// --- Música de fondo ---
let currentAudio = null;
let currentSongIndex = 0;
let songList = [
  'Jósean Log - Beso (Lyric Video).mp3',
  'Jósean Log - Chachachá (Lyric Video).mp3',
  'Río Roma - Por Eso Te Amo (Reempaque (Videoclip)).mp3',
  'MILO J - M.A.I (Video Oficial).mp3',
  'tus ojos mi amor.mp3'
];

function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  currentAudio = audio;
  
  // --- Opción archivo local por parámetro 'musica' ---
  let musicaParam = getURLParam('musica');
  if (musicaParam) {
    // Decodifica y previene rutas maliciosas
    musicaParam = decodeURIComponent(musicaParam).replace(/[^\w\d .\-]/g, '');
    audio.src = 'Music/' + musicaParam;
    songList = [musicaParam];
  } else {
    // Usar la primera canción de la lista
    audio.src = 'Music/' + songList[0];
  }

  // --- Opción YouTube (solo mensaje de ayuda) ---
  let youtubeParam = getURLParam('youtube');
  if (youtubeParam) {
    // Muestra mensaje de ayuda para descargar el audio
    let helpMsg = document.getElementById('yt-help-msg');
    if (!helpMsg) {
      helpMsg = document.createElement('div');
      helpMsg.id = 'yt-help-msg';
      helpMsg.style.position = 'fixed';
      helpMsg.style.right = '18px';
      helpMsg.style.bottom = '240px';
      helpMsg.style.background = 'rgba(255,255,255,0.95)';
      helpMsg.style.color = '#e60026';
      helpMsg.style.padding = '10px 16px';
      helpMsg.style.borderRadius = '12px';
      helpMsg.style.boxShadow = '0 2px 8px #e6002633';
      helpMsg.style.fontSize = '1.05em';
      helpMsg.style.zIndex = 100;
      helpMsg.innerHTML = 'Para usar música de YouTube, descarga el audio, colócalo en la carpeta <b>Music</b> y usa la URL así:<br><br><code>?musica=nombre.mp3</code>';
      document.body.appendChild(helpMsg);
      setTimeout(() => { if(helpMsg) helpMsg.remove(); }, 15000);
    }
  }

  // Botón de Play/Pause (ARRIBA)
  let playBtn = document.getElementById('music-btn');
  if (!playBtn) {
    playBtn = document.createElement('button');
    playBtn.id = 'music-btn';
    playBtn.textContent = '🔊';
    playBtn.style.position = 'fixed';
    playBtn.style.bottom = '80px';
    playBtn.style.right = '20px';
    playBtn.style.zIndex = 99;
    playBtn.style.background = 'rgba(255,255,255,0.85)';
    playBtn.style.border = 'none';
    playBtn.style.borderRadius = '50%';
    playBtn.style.width = '45px';
    playBtn.style.height = '45px';
    playBtn.style.fontSize = '1.3em';
    playBtn.style.display = 'flex';
    playBtn.style.alignItems = 'center';
    playBtn.style.justifyContent = 'center';
    playBtn.style.padding = '0';
    playBtn.style.cursor = 'pointer';
    playBtn.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    playBtn.style.transition = 'all 0.3s ease';
    
    
    document.body.appendChild(playBtn);
  }

  // Botón para cambiar canción (ABAJO)
  let changeSongBtn = document.getElementById('change-song-btn');
  if (!changeSongBtn && songList.length > 1) {
    changeSongBtn = document.createElement('button');
    changeSongBtn.id = 'change-song-btn';
    changeSongBtn.textContent = '⏭️';
    changeSongBtn.style.position = 'fixed';
    changeSongBtn.style.bottom = '20px';
    changeSongBtn.style.right = '20px';
    changeSongBtn.style.zIndex = 99;
    changeSongBtn.style.background = 'rgba(255,255,255,0.85)';
    changeSongBtn.style.border = 'none';
    changeSongBtn.style.borderRadius = '50%';
    changeSongBtn.style.width = '45px';
    changeSongBtn.style.height = '45px';
    changeSongBtn.style.fontSize = '1.3em';
    changeSongBtn.style.display = 'flex';
    changeSongBtn.style.alignItems = 'center';
    changeSongBtn.style.justifyContent = 'center';
    changeSongBtn.style.padding = '0';
    changeSongBtn.style.cursor = 'pointer';
    changeSongBtn.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    changeSongBtn.style.transition = 'all 0.3s ease';
    
  
    
    document.body.appendChild(changeSongBtn);
    
    // Evento para cambiar canción
    changeSongBtn.onclick = function() {
      if (songList.length > 1) {
        currentSongIndex = (currentSongIndex + 1) % songList.length;
        let wasPlaying = !audio.paused;
        
        audio.src = 'Music/' + songList[currentSongIndex];
        audio.load();
        
        if (wasPlaying) {
          audio.play();
        }
        
        showNotification('🎵 Canción cambiada');
        
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
          this.style.transform = 'scale(1)';
        }, 200);
      }
    };
  }
  
  audio.volume = 0.7;
  audio.loop = true;
  
  // Evento para el botón de play/pause
  playBtn.onclick = function() {
    if (audio.paused) {
      audio.play();
      playBtn.textContent = '🔊';
    } else {
      audio.pause();
      playBtn.textContent = '🔈';
    }
  };
  
  // ===== PARTE IMPORTANTE: REPRODUCCIÓN AUTOMÁTICA =====
  
  // Intentar reproducir inmediatamente
  let playPromise = audio.play();
  
  if (playPromise !== undefined) {
    playPromise.then(() => {
      playBtn.textContent = '🔊';
      console.log('Reproducción automática exitosa');
    }).catch(() => {
      // Si falla el autoplay, mostramos el botón en estado "play"
      playBtn.textContent = '▶️';
      console.log('Autoplay bloqueado - esperando interacción del usuario');
      
      // Crear un mensaje sutil para que el usuario sepa que debe hacer click
      let autoPlayMsg = document.createElement('div');
      autoPlayMsg.id = 'autoplay-msg';
      autoPlayMsg.textContent = '🔊 Haz click para reproducir música';
      autoPlayMsg.style.position = 'fixed';
      autoPlayMsg.style.bottom = '140px';
      autoPlayMsg.style.right = '20px';
      autoPlayMsg.style.background = 'rgba(230, 0, 38, 0.9)';
      autoPlayMsg.style.color = 'white';
      autoPlayMsg.style.padding = '8px 15px';
      autoPlayMsg.style.borderRadius = '20px';
      autoPlayMsg.style.fontSize = '0.7em';
      autoPlayMsg.style.zIndex = 98;
      autoPlayMsg.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
      autoPlayMsg.style.animation = 'fadeInOut 3s ease forwards';
      document.body.appendChild(autoPlayMsg);
      
      // Eliminar el mensaje después de 3 segundos
      setTimeout(() => {
        if (autoPlayMsg.parentNode) autoPlayMsg.parentNode.removeChild(autoPlayMsg);
      }, 3000);
    });
  }
  
  // ===== FORZAR REPRODUCCIÓN EN DISPOSITIVOS MÓVILES =====
  // Esta función hace que la música se reproduzca cuando el usuario toca la pantalla
  document.body.addEventListener('touchstart', function forcePlay() {
    if (audio.paused) {
      audio.play().then(() => {
        playBtn.textContent = '🔊';
        console.log('Reproducción iniciada por touch');
      }).catch(e => console.log('Error en reproducción táctil:', e));
      document.body.removeEventListener('touchstart', forcePlay);
    }
  }, { once: true });
  
  // También para clicks con mouse en computadoras
  document.body.addEventListener('click', function forcePlayClick() {
    if (audio.paused) {
      audio.play().then(() => {
        playBtn.textContent = '🔊';
        console.log('Reproducción iniciada por click');
      }).catch(e => console.log('Error en reproducción por click:', e));
      document.body.removeEventListener('click', forcePlayClick);
    }
  }, { once: true });
}

// Función para mostrar notificaciones breves
function showNotification(message) {
  let oldNotif = document.getElementById('music-notification');
  if (oldNotif) oldNotif.remove();
  
  let notif = document.createElement('div');
  notif.id = 'music-notification';
  notif.textContent = message;
  notif.style.position = 'fixed';
  notif.style.bottom = '70px';
  notif.style.right = '20px';
  notif.style.background = 'rgba(230, 0, 38, 0.9)';
  notif.style.color = 'white';
  notif.style.padding = '5px 12px';
  notif.style.borderRadius = '20px';
  notif.style.fontSize = '0.85em';
  notif.style.zIndex = 100;
  notif.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
  notif.style.animation = 'fadeInOut 2s ease forwards';
  notif.style.whiteSpace = 'nowrap';
  
  // Añadir estilos para la animación si no existen
  if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes fadeInOut {
        0% { opacity: 0; transform: translateY(10px); }
        20% { opacity: 1; transform: translateY(0); }
        80% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-10px); }
      }
    `;
    document.head.appendChild(style);
  }
  
  document.body.appendChild(notif);
  
  setTimeout(() => {
    if (notif.parentNode) notif.parentNode.removeChild(notif);
  }, 2000);
}