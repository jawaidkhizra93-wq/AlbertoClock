/* Contact Us form validation (jQuery) */
$(document).ready(function () {
  function showError(id, msg) {
    $(id).text(msg).fadeIn(200);
  }

  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    $('.contact-error').hide();
    var ok = true;

    var name = $.trim($('#cName').val());
    var email = $.trim($('#cEmail').val());
    var phone = $.trim($('#cPhone').val());
    var subject = $.trim($('#cSubject').val());
    var message = $.trim($('#cMessage').val());

    if (name.length < 3) {
      showError('#errName', 'Please enter your name (at least 3 letters).');
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('#errEmail', 'Please enter a valid email address.');
      ok = false;
    }
    if (!/^[+]?[0-9\s-]{10,15}$/.test(phone)) {
      showError('#errPhone', 'Please enter a valid phone number.');
      ok = false;
    }
    if (subject.length < 3) {
      showError('#errSubject', 'Please enter a subject.');
      ok = false;
    }
    if (message.length < 10) {
      showError('#errMessage', 'Message must be at least 10 characters.');
      ok = false;
    }

    if (ok) {
      this.reset();
      $('#contactSuccess').fadeIn(400).delay(5000).fadeOut(400);
    }
  });
});