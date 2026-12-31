'use strict';

const tracks = [
  { image: 'song_phir_mohabbat.jpg', title: 'Phir Mohabbat', artist: 'Mohammed Irfan, Arijit Singh, Saim Bhat, Mithoon, Sayeed Quadri', duration: 329 },
  { image: 'song_tere_mast.jpg', title: 'Tere Mast Mast Do Nain', artist: 'Rahat Fateh Ali Khan', duration: 358 },
  { image: 'song_sapna_jahan.jpg', title: 'Sapna Jahan (From "Brothers")', artist: 'Ajay-Atul, Sonu Nigam, Neeti Mohan', duration: 0 }
];

const shelves = [
  { title: 'Recommended Stations', large: true, cards: [
    ['station_arijit.jpg', 'Arijit Singh', 'Arijit Singh, Pritam, Anirudh Ravichander, Alka Yagnik, A.R. Rahman', 'Radio'],
    ['station_kishore.jpg', 'Kishore Kumar', 'Kishore Kumar, R. D. Burman, Mohammed Rafi, Kalyanji-Anandji', 'Radio'],
    ['station_pritam.jpg', 'Pritam', 'Pritam, A.R. Rahman, Shankar-Ehsaan-Loy, Shaarib Toshi', 'Radio'],
    ['radio_diljit.jpg', 'Diljit Dosanjh', 'Karan Aujla, Shashwat Sachdev, Badshah, Shubh', 'Radio'],
    ['radio_shreya.jpg', 'Shreya Ghoshal', 'Shreya Ghoshal, A.R. Rahman, Sachin-Jigar, Vishal-Shekhar', 'Radio'],
    ['radio_rahman.jpg', 'A. R. Rahman', 'A.R. Rahman, K. S. Chithra, Shankar Mahadevan', 'Radio']
  ]},
  { title: 'Recommended for today', cards: [
    ['album_rahat.jpg', 'Soulful Songs Of Rahat Fateh Ali Khan', 'Rahat Fateh Ali Khan', 'Compilation'],
    ['album_kk.jpg', 'Teri Yaadon Mein - K.K.', 'KK', 'Compilation'],
    ['album_raaz.jpg', 'RAAZ - The Mystery Continues (Original Motion Picture Soundtrack)', 'Pranaay, Shaarib Toshi, Raju Singh', 'Album'],
    ['album_anand.jpg', 'Anand', 'Salil Chowdhury', 'EP']
  ]},
  { artist: 'Pritam', avatar: 'station_pritam.jpg', cards: [
    ['playlist_love_forever.jpg', 'Love Forever With Arijit Singh', 'Arijit Singh', 'Compilation'],
    ['playlist_grwm.jpg', '#GRWM Hindi', 'Pritam, Sachin-Jigar, Rahat Fateh Ali Khan', 'Playlist'],
    ['playlist_armaan.jpg', 'Bollywood Romantic Songs With Armaan Malik', 'Armaan Malik', 'Compilation'],
    ['playlist_bollywood_chill.jpg', 'Bollywood & Chill', 'Pritam, Sachin-Jigar, Atif Aslam', 'Playlist'],
    ['playlist_winter_love.jpg', 'Winter of Love', 'Pritam, Sachin-Jigar, Vishal-Shekhar', 'Playlist']
  ]},
  { artist: 'Kishore Kumar', avatar: 'station_kishore.jpg', cards: [
    ['album_anand.jpg', 'Anand', 'Salil Chowdhury', 'EP'],
    ['album_brahmachari.jpg', 'Brahmachari', 'Shankar Jaikishan', 'Album'],
    ['artist_salil.jpg', 'Salil Chowdhury', 'Artist', 'Artist']
  ]},
  { artist: 'Arijit Singh', avatar: 'station_arijit.jpg', cards: [
    ['playlist_armaan.jpg', 'Bollywood Romantic Songs With Armaan Malik', 'Armaan Malik', 'Compilation'],
    ['playlist_bollywood_chill.jpg', 'Bollywood & Chill', 'Pritam, Sachin-Jigar, Atif Aslam', 'Playlist'],
    ['playlist_winter_love.jpg', 'Winter of Love', 'Pritam, Sachin-Jigar, Vishal-Shekhar', 'Playlist']
  ]},
  { title: 'Based on your recent listening', cards: [
    ['recent_valentines.jpg', "Trending Valentine's Hits", 'Arijit Singh, Pritam, A.R. Rahman, Sachin-Jigar', 'Playlist'],
    ['recent_bollywood_mush.jpg', 'Bollywood Mush', 'Pritam, Sachin-Jigar, Mithoon, Rahat Fateh Ali Khan', 'Playlist'],
    ['recent_1am.jpg', '1 AM Feels Hindi', 'Pritam, Sachin-Jigar, Vishal-Shekhar', 'Playlist']
  ]},
  { title: 'Popular radio', large: true, cards: [
    ['radio_diljit.jpg', 'Diljit Dosanjh', 'Karan Aujla, Shashwat Sachdev, Badshah, Shubh', 'Radio'],
    ['radio_shreya.jpg', 'Shreya Ghoshal', 'Shreya Ghoshal, A.R. Rahman, Sachin-Jigar', 'Radio'],
    ['radio_rahman.jpg', 'A. R. Rahman', 'A.R. Rahman, K. S. Chithra, Shankar Mahadevan', 'Radio']
  ]},
  { title: 'Top artist & tracks of 2026', cards: [
    ['top_hindi_2026.jpg', 'Top Hindi Tracks of 2026', 'Arijit Singh, Atif Aslam, Shashwat Sachdev', 'Playlist'],
    ['top_tamil_2026.jpg', 'Top Tamil Tracks of 2026', 'Anirudh Ravichander, Sai Abhyankkar, G. V. Prakash', 'Playlist'],
    ['top_tamil_artists.jpg', 'Top Tamil Artists of 2026', 'Anirudh Ravichander, A. R. Rahman', 'Playlist']
  ]},
  { title: 'Trending songs for you', eyebrow: "Rising tracks we think you'll like", tracks: [
    ['song_phir_mohabbat.jpg', 'Paisa', 'Duryodhan Rana, Hiten'],
    ['song_tere_mast.jpg', 'Dilhaara', 'OutStation'],
    ['song_sapna_jahan.jpg', 'Tu Keh De Toh (From "Call Me Bae - Season 2")', 'Anuv Jain']
  ]},
  { title: 'Sad songs', cards: [
    ['sad_haryanvi.jpg', 'Sad Haryanvi Hits', 'Masoom Sharma, Banjaare, Raj Mawar, Kay D', 'Playlist'],
    ['sad_tanhayee.jpg', 'Tanhayee', 'Alka Yagnik, Atif Aslam, Kumar Sanu, Sonu Nigam', 'Playlist'],
    ['love_haryana.jpg', 'Love in Haryana', 'Banjaare, Khasa Aala Chahar, Raj Mawar', 'Playlist']
  ]},
  { title: 'Workout', cards: [
    ['workout_chala.jpg', 'Chala Chal', 'Pritam, A.R. Rahman, Sunidhi Chauhan', 'Playlist'],
    ['workout_kollywood.jpg', 'Kollywood Workout', 'Anirudh Ravichander, Sai Abhyankkar, Harris Jayaraj', 'Playlist'],
    ['workout_marathi.jpg', 'Marathi Workout', 'Ajay-Atul, Ajay Gogavale, YUNG DSA', 'Playlist']
  ]},
  { title: 'Happy', cards: [
    ['happy_barso_re.jpg', 'Barso Re', 'Arijit Singh, Shankar-Ehsaan-Loy, A.R. Rahman', 'Playlist'],
    ['happy_indie.jpg', 'Indie Shower Tunes', 'Anuv Jain, Banjaare, Faheem Abdullah', 'Playlist'],
    ['happy_oye.jpg', 'Happy Oye!', 'Karan Aujla, Diljit Dosanjh, AP Dhillon', 'Playlist']
  ]}
];

const quickTracks = document.getElementById('quick-tracks');
const homeSections = document.getElementById('home-sections');
const toast = document.getElementById('toast');
let toastTimer;
let currentPage = 'Home';
let currentFilter = 'All';
let currentQueue = tracks.slice();
let currentQueueIndex = 0;
let currentTrack = tracks[0];
let isPlaying = false;
let secretTapCount = 0;
let pinBuffer = '';
const SECRET_PIN = '1014';

const ARTWORK_FALLBACKS = {
  'song_tere_mast.jpg': 'album_rahat.jpg',
  'station_arijit.jpg': 'station_kishore.jpg',
  'station_pritam.jpg': 'radio_shreya.jpg',
  'radio_diljit.jpg': 'radio_rahman.jpg',
  'album_kk.jpg': 'album_brahmachari.jpg',
  'album_raaz.jpg': 'song_phir_mohabbat.jpg',
  'album_anand.jpg': 'album_brahmachari.jpg',
  'playlist_love_forever.jpg': 'song_phir_mohabbat.jpg',
  'playlist_grwm.jpg': 'song_sapna_jahan.jpg',
  'playlist_bollywood_chill.jpg': 'happy_barso_re.jpg',
  'playlist_winter_love.jpg': 'love_haryana.jpg',
  'recent_valentines.jpg': 'song_phir_mohabbat.jpg',
  'recent_1am.jpg': 'recent_bollywood_mush.jpg',
  'top_hindi_2026.jpg': 'happy_barso_re.jpg',
  'top_tamil_2026.jpg': 'top_tamil_artists.jpg',
  'sad_tanhayee.jpg': 'album_rahat.jpg',
  'workout_chala.jpg': 'love_haryana.jpg',
  'workout_kollywood.jpg': 'happy_barso_re.jpg',
  'workout_marathi.jpg': 'station_kishore.jpg',
  'happy_indie.jpg': 'song_sapna_jahan.jpg',
  'happy_oye.jpg': 'happy_barso_re.jpg'
};
function img(name) {
  const assets = window.MUSIC_SHELL_ASSETS || {};
  if (assets[name]) return assets[name];
  const fallback = ARTWORK_FALLBACKS[name] || 'song_phir_mohabbat.jpg';
  return assets[fallback] || Object.values(assets)[0] || `assets/${name}`;
}
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
}
function makeTrackRow(track, sourceName = 'Your music', queue = tracks) {
  const row = document.createElement('div');
  row.className = 'track-row';
  row.innerHTML = `<img class="track-cover" src="${img(track.image)}" alt="" loading="lazy"><div class="track-copy"><div class="track-title"></div><div class="track-subtitle"></div></div><button class="more-button" aria-label="More options">⋮</button>`;
  row.querySelector('.track-title').textContent = track.title;
  row.querySelector('.track-subtitle').textContent = track.artist;
  row.addEventListener('click', () => openPlayer(track, sourceName, queue));
  row.querySelector('.more-button').addEventListener('click', (event) => { event.stopPropagation(); notify(`More options: ${track.title}`); });
  return row;
}
function makeTile(card, sourceName = 'Recommended music', collection = [card]) {
  const [image, title, subtitle, type = 'Playlist'] = card;
  const tile = document.createElement('article');
  tile.className = 'music-tile';
  const art = document.createElement('div');
  art.className = 'tile-art-wrap';
  const picture = document.createElement('img');
  picture.className = 'tile-art'; picture.src = img(image); picture.alt = title; picture.loading = 'lazy';
  art.appendChild(picture);
  if (type === 'Radio') {
    const radio = document.createElement('span'); radio.className = 'radio-label'; radio.textContent = 'RADIO'; art.appendChild(radio);
    const mark = document.createElement('span'); mark.className = 'radio-mark'; mark.textContent = '◉'; art.appendChild(mark);
  }
  const kind = document.createElement('div'); kind.className = 'tile-type'; kind.textContent = type;
  const name = document.createElement('div'); name.className = 'tile-title'; name.textContent = title;
  const desc = document.createElement('div'); desc.className = 'tile-subtitle'; desc.textContent = subtitle;
  tile.append(art, kind, name, desc);
  const queue = collection.map(entry => ({ image: entry[0], title: entry[1], artist: entry[2], duration: 0 }));
  tile.addEventListener('click', () => openPlayer({ image, title, artist: subtitle, duration: 0 }, sourceName, queue));
  return tile;
}
function formatTime(seconds) {
  if (!seconds || !Number.isFinite(seconds)) return '--:--';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}
function paintPlayer(track, sourceName) {
  currentTrack = track;
  document.getElementById('player-title').textContent = track.title || 'Unknown track';
  document.getElementById('player-artist').textContent = track.artist || '';
  document.getElementById('player-source-name').textContent = sourceName || 'Your music';
  document.getElementById('player-art').src = img(track.image);
  document.getElementById('player-art').alt = `${track.title || 'Song'} artwork`;
  document.getElementById('player-backdrop').style.backgroundImage = `url("${img(track.image)}")`;
  document.getElementById('player-progress').value = 0;
  document.getElementById('player-current-time').textContent = '0:00';
  document.getElementById('player-duration').textContent = formatTime(track.duration);
  isPlaying = false;
  document.getElementById('player-play').classList.remove('is-playing');
  document.getElementById('player-play').setAttribute('aria-label', 'Play');
  document.getElementById('now-playing').scrollTop = 0;
}
function openPlayer(track, sourceName = 'Your music', queue = tracks) {
  currentQueue = Array.isArray(queue) && queue.length ? queue.slice() : [track];
  currentQueueIndex = currentQueue.findIndex(item => item.title === track.title && item.image === track.image);
  if (currentQueueIndex < 0) { currentQueue.unshift(track); currentQueueIndex = 0; }
  paintPlayer(track, sourceName);
  const player = document.getElementById('now-playing');
  player.classList.add('open');
  player.setAttribute('aria-hidden', 'false');
}
function closePlayer() {
  secretTapCount = 0;
  const player = document.getElementById('now-playing');
  player.classList.remove('open');
  player.setAttribute('aria-hidden', 'true');
  isPlaying = false;
}
function stepTrack(direction) {
  if (!currentQueue.length) return;
  currentQueueIndex = (currentQueueIndex + direction + currentQueue.length) % currentQueue.length;
  paintPlayer(currentQueue[currentQueueIndex], document.getElementById('player-source-name').textContent);
}
function renderHome() {
  homeSections.innerHTML = '';
  quickTracks.innerHTML = '';
  if (currentFilter !== 'Podcasts' && currentFilter !== 'Audiobooks') {
    tracks.forEach(track => quickTracks.appendChild(makeTrackRow(track)));
  }
  shelves.forEach(section => {
    if (currentFilter === 'Podcasts' || currentFilter === 'Audiobooks') return;
    const wrap = document.createElement('section'); wrap.className = 'shelf';
    if (section.tracks) {
      if (section.eyebrow) { const eye = document.createElement('p'); eye.className = 'eyebrow'; eye.textContent = section.eyebrow; wrap.appendChild(eye); }
      const heading = document.createElement('h2'); heading.className = 'shelf-heading'; heading.textContent = section.title; wrap.appendChild(heading);
      const trackQueue = section.tracks.map(t => ({image:t[0], title:t[1], artist:t[2], duration:0}));
      section.tracks.forEach(t => wrap.appendChild(makeTrackRow({image:t[0], title:t[1], artist:t[2], duration:0}, section.title, trackQueue)));
    } else {
      if (section.artist) {
        const head = document.createElement('div'); head.className = 'artist-heading';
        const avatar = document.createElement('img'); avatar.className = 'artist-avatar'; avatar.src = img(section.avatar); avatar.alt = '';
        const words = document.createElement('div'); words.innerHTML = '<div class="artist-eyebrow">More like</div>';
        const artist = document.createElement('div'); artist.className = 'artist-name'; artist.textContent = section.artist; words.appendChild(artist);
        head.append(avatar, words); wrap.appendChild(head);
      } else {
        const heading = document.createElement('h2'); heading.className = 'shelf-heading'; heading.textContent = section.title; wrap.appendChild(heading);
      }
      const row = document.createElement('div'); row.className = 'shelf-track';
      const sourceName = section.title || section.artist || 'Recommended music';
      section.cards.forEach(card => row.appendChild(makeTile(card, sourceName, section.cards)));
      wrap.appendChild(row);
    }
    homeSections.appendChild(wrap);
  });
  if (currentFilter === 'Podcasts' || currentFilter === 'Audiobooks') {
    const heading = document.createElement('h2'); heading.className = 'page-heading'; heading.textContent = currentFilter;
    const note = document.createElement('div'); note.className = 'empty-panel'; note.textContent = `${currentFilter} collections will appear here when this section is added.`;
    homeSections.append(heading, note);
  }
}
function renderPage(page) {
  currentPage = page;
  document.querySelectorAll('.nav-item').forEach(item => {
    const active = item.dataset.page === page;
    item.classList.toggle('selected', active);
    if (active) item.setAttribute('aria-current', 'page'); else item.removeAttribute('aria-current');
  });
  document.querySelector('.intro-section').style.display = page === 'Home' ? '' : 'none';
  homeSections.style.display = page === 'Home' ? '' : 'none';
  const existingUtilityPage = document.getElementById('utility-page');
  if (existingUtilityPage) existingUtilityPage.style.display = page === 'Home' ? 'none' : '';
  if (page === 'Home') { renderHome(); return; }
  let content = document.getElementById('utility-page');
  if (!content) { content = document.createElement('section'); content.id = 'utility-page'; document.getElementById('main-content').appendChild(content); }
  content.style.display = '';
  if (page === 'Search') {
    content.innerHTML = '<h1 class="page-heading">Search</h1><label class="search-box"><span>⌕</span><input id="search-input" type="search" placeholder="What do you want to play?" autocomplete="off"></label><div id="search-results"></div>';
    const input = content.querySelector('#search-input');
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      const results = content.querySelector('#search-results'); results.innerHTML = '';
      if (!q) return;
      const all = [...tracks, ...shelves.flatMap(s => (s.cards || []).map(c => ({image:c[0], title:c[1], artist:c[2]}))), ...shelves.flatMap(s => s.tracks || []).map(t => ({image:t[0],title:t[1],artist:t[2]}))];
      const unique = new Map(); all.filter(x => `${x.title} ${x.artist}`.toLowerCase().includes(q)).forEach(x => unique.set(x.title, x));
      [...unique.values()].slice(0, 12).forEach(x => results.appendChild(makeTrackRow(x)));
      if (!results.children.length) { const empty = document.createElement('div'); empty.className = 'empty-panel'; empty.textContent = 'No results found.'; results.appendChild(empty); }
    });
    input.focus({preventScroll:true});
  } else {
    const copy = {
      'Your Library': ['Your Library', 'Your saved music and playlists will appear here.'],
      'Premium': ['Explore Premium', 'Premium options can be connected in a later setup step.'],
      'Create': ['Create your playlist', 'Playlist creation will be added in a later setup step.']
    }[page];
    content.innerHTML = `<h1 class="page-heading">${copy[0]}</h1><div class="empty-panel">${copy[1]}</div>`;
  }
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button));
  renderPage('Home');
  document.querySelector('.main-content').scrollTo({top:0, behavior:'smooth'});
}));
document.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => {
  renderPage(button.dataset.page);
  document.querySelector('.main-content').scrollTo({top:0, behavior:'smooth'});
}));

document.getElementById('player-close').addEventListener('click', closePlayer);
document.getElementById('player-play').addEventListener('click', () => {
  isPlaying = !isPlaying;
  const button = document.getElementById('player-play');
  button.classList.toggle('is-playing', isPlaying);
  button.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
});
document.getElementById('player-next').addEventListener('click', () => stepTrack(1));
document.getElementById('player-previous').addEventListener('click', () => stepTrack(-1));
document.getElementById('player-progress').addEventListener('input', event => {
  const duration = currentTrack && currentTrack.duration ? currentTrack.duration : 0;
  const elapsed = duration * (Number(event.target.value) / 100);
  document.getElementById('player-current-time').textContent = duration ? formatTime(elapsed) : '--:--';
});
document.getElementById('player-like').addEventListener('click', event => {
  const button = event.currentTarget;
  button.classList.toggle('active');
  button.textContent = button.classList.contains('active') ? '♥' : '♡';
});
document.getElementById('player-add').addEventListener('click', () => {
  // Keep the + symbol visually unchanged; ten taps reveal the PIN gate.
  secretTapCount += 1;
  if (secretTapCount >= 10) {
    secretTapCount = 0;
    openPinScreen();
  }
});
document.getElementById('player-shuffle').addEventListener('click', event => event.currentTarget.classList.toggle('active'));
document.getElementById('player-repeat').addEventListener('click', event => event.currentTarget.classList.toggle('active'));
document.getElementById('player-menu').addEventListener('click', () => notify('More song options'));
document.getElementById('player-devices').addEventListener('click', () => notify('Device connection will be added later'));
document.getElementById('player-share').addEventListener('click', () => notify('Share will be added later'));
document.getElementById('player-queue').addEventListener('click', () => notify(`${currentQueue.length} items in this music section`));
function openPinScreen() {
  pinBuffer = '';
  updatePinDots();
  document.getElementById('pin-error').textContent = '';
  const pinScreen = document.getElementById('pin-screen');
  pinScreen.classList.add('open');
  pinScreen.setAttribute('aria-hidden', 'false');
}
function closePinScreen() {
  const pinScreen = document.getElementById('pin-screen');
  pinScreen.classList.remove('open');
  pinScreen.setAttribute('aria-hidden', 'true');
  pinBuffer = '';
  updatePinDots();
}
function updatePinDots() {
  document.querySelectorAll('#pin-dots span').forEach((dot, index) => dot.classList.toggle('filled', index < pinBuffer.length));
}
function clearPin(withError = false) {
  pinBuffer = '';
  updatePinDots();
  document.getElementById('pin-error').textContent = withError ? 'Incorrect PIN. Try again.' : '';
}
function submitPinDigit(digit) {
  if (pinBuffer.length >= 4) return;
  document.getElementById('pin-error').textContent = '';
  pinBuffer += digit;
  updatePinDots();
  if (pinBuffer.length === 4) {
    if (pinBuffer === SECRET_PIN) {
      closePinScreen();
      openHiddenAppsScreen();
    } else {
      setTimeout(() => clearPin(true), 240);
    }
  }
}
function openHiddenAppsScreen() {
  const screen = document.getElementById('hidden-apps-screen');
  screen.classList.add('open');
  screen.setAttribute('aria-hidden', 'false');
}
function closeHiddenAppsScreen() {
  const screen = document.getElementById('hidden-apps-screen');
  screen.classList.remove('open');
  screen.setAttribute('aria-hidden', 'true');
}
const RETURN_TO_MUSIC_HOME_KEY = 'musicshell.returnToMusicHome';

const socialWebApps = {
  instagram: {
    name: 'Instagram',
    url: 'https://www.instagram.com/direct/inbox/'
  },
  snapchat: {
    name: 'Snapchat',
    url: 'https://web.snapchat.com/'
  }
};

function resetToMusicHome() {
  // A return from any social website always starts a fresh private-access flow.
  secretTapCount = 0;
  pinBuffer = '';
  isPlaying = false;
  closePinScreen();
  closeHiddenAppsScreen();
  closePlayer();
  currentFilter = 'All';
  document.querySelectorAll('.filter').forEach(button => {
    button.classList.toggle('active', button.dataset.filter === 'All');
  });
  renderPage('Home');
  const main = document.querySelector('.main-content');
  if (main) main.scrollTo({ top: 0, behavior: 'instant' });
}

function openSocialWebApp(appName) {
  const appPackages = {
    instagram: 'com.instagram.android',
    snapchat: 'com.snapchat.android',
    whatsapp: 'com.whatsapp'
  };
  const packageName = appPackages[appName];
  if (!packageName) return;

  // Always close the private UI before handing off to the official app.
  resetToMusicHome();
  try {
    sessionStorage.setItem(RETURN_TO_MUSIC_HOME_KEY, '1');
    sessionStorage.setItem('musicshell.lastPrivateService', appName);
  } catch (error) {
    console.warn('Could not mark private-service return state:', error);
  }

  // Native Android builds launch the real installed app; its own sign-in flow
  // remains responsible for credentials and OTP verification.
  if (window.MusicShellBridge &&
      typeof window.MusicShellBridge.openSocialApp === 'function') {
    window.MusicShellBridge.openSocialApp(appName);
    return;
  }

  // Fallback for WebView wrappers without the native bridge.
  const storeUrl = encodeURIComponent(
    'https://play.google.com/store/apps/details?id=' + packageName
  );
  const intentUrl =
    'intent://#Intent;action=android.intent.action.MAIN;' +
    'category=android.intent.category.LAUNCHER;' +
    'package=' + packageName +
    ';S.browser_fallback_url=' + storeUrl + ';end';
  window.location.assign(intentUrl);
}

function installAppBackHandler() {
  const handler = function () {
    const pin = document.getElementById('pin-screen');
    const hidden = document.getElementById('hidden-apps-screen');
    const player = document.getElementById('now-playing');

    if (pin && pin.classList.contains('open')) {
      closePinScreen();
      return true;
    }
    if (hidden && hidden.classList.contains('open')) {
      closeHiddenAppsScreen();
      secretTapCount = 0;
      return true;
    }
    if (player && player.classList.contains('open')) {
      closePlayer();
      return true;
    }
    if (currentPage !== 'Home') {
      resetToMusicHome();
      return true;
    }
    return false; // let AppMint close/exit from the Music home screen
  };

  window.MusicShellNativeBack = handler;

  if (window.AppMint && typeof window.AppMint.setBackHandler === 'function') {
    window.AppMint.setBackHandler(handler);
  } else if (window.WebToApk && typeof window.WebToApk.setBackHandler === 'function') {
    window.WebToApk.setBackHandler(handler);
  }
}

document.getElementById('pin-close').addEventListener('click', closePinScreen);
document.querySelectorAll('[data-pin-key]').forEach(button => {
  button.addEventListener('click', () => submitPinDigit(button.dataset.pinKey));
});
document.querySelector('[data-pin-action="clear"]').addEventListener('click', () => clearPin(false));
document.querySelector('[data-pin-action="backspace"]').addEventListener('click', () => {
  pinBuffer = pinBuffer.slice(0, -1);
  document.getElementById('pin-error').textContent = '';
  updatePinDots();
});
document.getElementById('hidden-apps-back').addEventListener('click', closeHiddenAppsScreen);
document.getElementById('hidden-apps-settings').addEventListener('click', () => notify('Private app shortcuts'));
document.querySelectorAll('[data-launch-app]').forEach(button => {
  button.addEventListener('click', () => openSocialWebApp(button.dataset.launchApp));
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closePlayer(); });
renderHome();
installAppBackHandler();

// Back from a social website restores this page. Always discard its previous
// player / PIN / Hidden Apps state and show the normal Music home screen.
window.addEventListener('pageshow', function () {
  let shouldReset = false;
  try {
    shouldReset = sessionStorage.getItem(RETURN_TO_MUSIC_HOME_KEY) === '1';
    if (shouldReset) {
      sessionStorage.removeItem(RETURN_TO_MUSIC_HOME_KEY);
      sessionStorage.removeItem('musicshell.lastPrivateService');
    }
  } catch (error) {
    console.warn('Could not read private-service return state:', error);
  }
  if (shouldReset) resetToMusicHome();
});
