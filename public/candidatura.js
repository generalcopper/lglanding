// Candidature: stesso servizio del modulo contatti, con il ruolo e il profilo LinkedIn nel messaggio.
(function () {
  'use strict';
  var form = document.getElementById('applyForm');
  if (!form) return;
  var success = document.getElementById('applySuccess'), errorBox = document.getElementById('applyError');
  var button = form.querySelector('button[type="submit"]'), label = button.textContent;
  var startedAt = Date.now(), sending = false, LIMIT = 2000;
  var fields = Array.from(form.querySelectorAll('.field input,.field textarea'));
  var emailRe = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i;

  function valid(field) {
    var value = field.value.trim();
    if (!value) return !field.required;
    if (field.type === 'email') return emailRe.test(value);
    if (field.name === 'telefono') return /^[+0-9().\s-]+$/.test(value) && value.replace(/\D/g, '').length >= 6;
    if (field.name === 'linkedin') return /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/\S+$/i.test(value);
    return true;
  }
  function check(field) {
    var good = valid(field);
    field.closest('.field').classList.toggle('invalid', !good);
    field.setAttribute('aria-invalid', String(!good));
    return good;
  }
  fields.forEach(function (field) {
    var hint = field.closest('.field').querySelector('.err'), help = field.closest('.field').querySelector('.hint');
    hint.id = field.id + 'Error';
    if (help) help.id = field.id + 'Hint';
    field.setAttribute('aria-describedby', (help ? help.id + ' ' : '') + hint.id);
    field.addEventListener('blur', function () { if (field.value.trim()) check(field); });
    field.addEventListener('input', function () { if (field.getAttribute('aria-invalid') === 'true') check(field); });
  });

  function fail(message) { errorBox.textContent = message; errorBox.hidden = false; }

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (sending) return;
    errorBox.hidden = true;
    var wrong = fields.filter(function (field) { return !check(field); });
    if (wrong.length) { wrong[0].focus(); return; }
    if (Date.now() - startedAt < 1000) { fail('Aspetta un istante prima di inviare.'); return; }
    var e = form.elements;
    var intro = 'CANDIDATURA: ' + form.dataset.role + '\n' + (e.linkedin.value.trim() ? 'LinkedIn: ' + e.linkedin.value.trim() + '\n' : '') + '\n';
    var message = intro + e.messaggio.value.trim();
    if (message.length > LIMIT) { fail('Il testo è troppo lungo di ' + (message.length - LIMIT) + ' caratteri. Accorcialo e riprova.'); e.messaggio.focus(); return; }
    sending = true;
    button.disabled = true;
    button.textContent = 'Invio in corso…';
    form.setAttribute('aria-busy', 'true');
    var controller = new AbortController(), timer = setTimeout(function () { controller.abort(); }, 25000);
    try {
      var response = await fetch(form.action, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'omit', signal: controller.signal,
        body: JSON.stringify({ website: e.website.value, startedAt: startedAt, referente: e.referente.value.trim(), email: e.email.value.trim(), telefono: e.telefono.value.trim(), messaggio: message })
      });
      var result = await response.json();
      if (!response.ok || result.ok !== true) { var error = new Error('send_failed'); error.code = result.error; throw error; }
      form.hidden = true;
      success.classList.add('show');
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    } catch (error) {
      fail({
        rate_limited: 'Risultano già diversi invii. Riprova tra un’ora oppure scrivi a info@lgtrading.it.',
        invalid_referente: 'Controlla nome e cognome.', invalid_email: 'Controlla l’indirizzo email.', invalid_telefono: 'Controlla il numero di telefono.', invalid_messaggio: 'Controlla il testo: puoi scrivere fino a 2.000 caratteri.'
      }[error.code] || 'L’invio non è riuscito. Quello che hai scritto è ancora nel modulo: riprova oppure manda tutto a info@lgtrading.it.');
      if (error.code === 'invalid_timing') startedAt = Date.now();
    } finally {
      clearTimeout(timer);
      sending = false;
      button.disabled = false;
      button.textContent = label;
      form.removeAttribute('aria-busy');
    }
  });
})();
