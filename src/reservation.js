(function() {
  var form = document.getElementById('reservationForm');
  var feedback = document.getElementById('formFeedback');
  var dateInput = document.getElementById('resDate');

  var today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
  dateInput.value = today;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var name = document.getElementById('resName').value.trim();
    var email = document.getElementById('resEmail').value.trim();
    var phone = document.getElementById('resPhone').value.trim();
    var guests = document.getElementById('resGuests').value;
    var date = document.getElementById('resDate').value;
    var time = document.getElementById('resTime').value;
    var notes = document.getElementById('resNotes').value.trim();

    if (!name || !email || !phone || !guests || !date || !time) {
      feedback.textContent = 'Please fill in all required fields.';
      feedback.className = 'form-feedback error';
      return;
    }

    var reservations = JSON.parse(localStorage.getItem('seagullReservations') || '[]');
    reservations.push({ name: name, email: email, phone: phone, guests: guests, date: date, time: time, notes: notes });
    localStorage.setItem('seagullReservations', JSON.stringify(reservations));

    feedback.textContent = 'Thank you, ' + name + '! Your table for ' + guests + ' on ' + date + ' at ' + time + ' is reserved. We\'ll confirm via ' + email + '.';
    feedback.className = 'form-feedback success';
    form.reset();
    document.getElementById('resDate').value = today;
  });
})();
