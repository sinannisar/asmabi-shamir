/* Editable invitation data — add confirmed details only. Dates use local ISO datetime. */
const invitation = {
  names: ['Asmabi', 'Muhammed Shamir'],
  arabicNames: ['أسمابي', 'محمد شامر'],
  parents: ['D/o Abdul Hameed', 'S/o Abdul Salam TT'],
  familyLine: 'With the blessings of their families',
  message: 'request the pleasure of your company as they begin their life together in the blessed bond of Nikah.',
  weddingDate: '2026-12-30T17:00:00+05:30', // Venue local time (IST)
  dateLabel: 'Wednesday, 30 December 2026',
  timeLabel: '05:00 PM IST',
  venueName: 'Kurikkals Auditorium',
  address: 'Kolikkal — near Kolikal Jumua Masjid',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=kurikkals%20auditorium',
  mapEmbedUrl: 'https://maps.google.com/maps?q=kurikkals+auditorium&z=16&output=embed',
  events: [
    { type: 'The ceremony', name: 'Nikah', date: 'Wednesday, 30 December 2026', time: '05:00 PM IST', venue: 'Kurikkals Auditorium', address: 'Kolikkal — near Kolikal Jumua Masjid', mapUrl: 'https://www.google.com/maps/search/?api=1&query=kurikkals%20auditorium' }
  ],
  musicSrc: '' // Optional local MP3 path. Audio never autoplays.
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const directions = (address, mapUrl = '') => /^https?:\/\//i.test(mapUrl) ? mapUrl : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function render() {
  $('.cover-name-one').textContent = invitation.names[0];
  $('.cover-name-two').textContent = invitation.names[1];
  $$('.name-arabic-one').forEach((el) => el.textContent = invitation.arabicNames[0]);
  $$('.name-arabic-two').forEach((el) => el.textContent = invitation.arabicNames[1]);
  $('.family-line').textContent = invitation.familyLine;
  $('.cover-invite').textContent = invitation.message;
  $('.date-label').textContent = invitation.dateLabel;
  $('.time-label').textContent = invitation.timeLabel;
  $('.intro-copy').textContent = `${invitation.familyLine}, ${invitation.names[0]} and ${invitation.names[1]} ${invitation.message}`;
  $('.parentage-details').innerHTML = invitation.names.map((name, index) => `<p><span>${escapeHtml(name)}</span><small>${escapeHtml(invitation.parents[index])}</small></p>`).join('');
  $('.venue-name').textContent = invitation.venueName;
  $('.venue-address').textContent = invitation.address;
  $('.venue-map-frame').src = invitation.mapEmbedUrl;
  $('.venue-map-frame').title = `Map preview for ${invitation.venueName}`;
  $('.venue-map-open').href = directions(invitation.address, invitation.mapsUrl);
  $('.closing-mark').textContent = `${invitation.names[0]} & ${invitation.names[1]}`;
  const eventList = $('.event-list');
  eventList.innerHTML = invitation.events.map((event) => `<article class="event-card">
    <p class="event-type">${escapeHtml(event.type)}</p><h3 class="event-name">${escapeHtml(event.name)}</h3>
    <p class="event-meta">${escapeHtml(event.date)}<br>${escapeHtml(event.time)}</p>
    <p class="event-venue">${escapeHtml(event.venue)}</p><p class="event-meta">${escapeHtml(event.address)}</p>
    <a class="directions" href="${escapeHtml(directions(event.address, event.mapUrl))}" target="_blank" rel="noreferrer" aria-label="Get directions to ${escapeHtml(event.venue)}"><span aria-hidden="true">⌖</span> Directions <span aria-hidden="true">↗</span></a>
  </article>`).join('');
  $('.share-button').href = `https://wa.me/?text=${encodeURIComponent(`You are warmly invited to celebrate the Nikah of ${invitation.names[0]} & ${invitation.names[1]}. ${window.location.href}`)}`;
  document.title = `${invitation.names[0]} & ${invitation.names[1]} — Nikah Invitation`;
  const description = `Join us for the Nikah of ${invitation.names[0]} and ${invitation.names[1]} on ${invitation.dateLabel}, at ${invitation.venueName}.`;
  $('meta[name="description"]').content = description;
  $('meta[property="og:title"]').content = document.title;
  $('meta[property="og:description"]').content = description;
  $('meta[name="twitter:title"]').content = document.title;
  $('meta[name="twitter:description"]').content = description;
  const audio = $('.music-audio');
  const musicButton = $('.music-button');
  if (invitation.musicSrc) { audio.src = invitation.musicSrc; musicButton.hidden = false; }
  else musicButton.hidden = true;
  renderCountdown();
}

const units = ['days', 'hours', 'minutes', 'seconds'];
function renderCountdown() {
  const target = invitation.weddingDate ? new Date(invitation.weddingDate).getTime() : NaN;
  const validDate = Number.isFinite(target);
  const finished = validDate && Date.now() >= target;
  const remaining = Number.isFinite(target) && !finished ? target - Date.now() : 0;
  const values = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000)
  ];
  $('.timer-grid').innerHTML = units.map((unit, index) => `<div class="timer-cell"><div class="timer-value">${validDate ? String(values[index]).padStart(2, '0') : '—'}</div><div class="timer-label">${unit}</div></div>`).join('');
  $('.countdown #countdown-title').textContent = finished ? 'Alhamdulillah, the day has arrived' : 'Until we say “I do”';
  $('.countdown-lede').textContent = finished ? 'With grateful hearts, we look forward to celebrating this beautiful beginning with you.' : 'We are counting each moment until we gather, insha’Allah.';
  $('.timer-note').textContent = validDate ? `Mark your calendar · ${invitation.dateLabel}` : 'Add a confirmed weddingDate in script.js to start the live countdown.';
}

$('.open-button').addEventListener('click', () => {
  $('.cover').classList.add('opened');
  $('.open-button').textContent = 'Invitation opened';
  document.querySelector('#invitation').scrollIntoView({ behavior: 'smooth' });
});
$('.music-button').addEventListener('click', async () => {
  const audio = $('.music-audio');
  const button = $('.music-button');
  if (audio.paused) {
    try { await audio.play(); button.setAttribute('aria-pressed', 'true'); $('.music-icon').textContent = 'Ⅱ'; $(' .music-button span:last-child').textContent = 'Pause music'; }
    catch { button.setAttribute('aria-pressed', 'false'); }
  } else {
    audio.pause(); button.setAttribute('aria-pressed', 'false'); $('.music-icon').textContent = '▶'; $('.music-button span:last-child').textContent = 'Play music';
  }
});
$('.music-audio').addEventListener('ended', () => { $('.music-button').setAttribute('aria-pressed', 'false'); $('.music-icon').textContent = '▶'; $('.music-button span:last-child').textContent = 'Play music'; });
render();
window.setInterval(renderCountdown, 1000);
