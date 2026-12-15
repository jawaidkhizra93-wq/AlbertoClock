// "Book" ya "Contact Support" button dabane par form mein wahi service chun lo
document.querySelectorAll(".sup-book").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("supService").value = btn.dataset.service;
    document.getElementById("supportForm").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

// Form validation
// document.getElementById("supportForm").addEventListener("submit", e => {
//   e.preventDefault();

//   const name = document.getElementById("supName").value.trim();
//   const email = document.getElementById("supEmail").value.trim();
//   const phone = document.getElementById("supPhone").value.trim();
//   const service = document.getElementById("supService").value;
//   const msg = document.getElementById("supMsg").value.trim();
//   const result = document.getElementById("supResult");

//   const emailOk = /\S+@\S+\.\S+/.test(email);
//   const phoneOk = /^[0-9+\-\s]{7,15}$/.test(phone);

//   if (!name || !emailOk || !phoneOk || !service || !msg) {
//     result.innerHTML = '<span class="text-danger">Please fill all fields correctly (valid email and phone number).</span>';
//     return;
//   }

//   result.innerHTML = '<span class="text-success">Thank you, ' + name + '! Your ' + service + ' request has been received. We will contact you soon.</span>';
//   e.target.reset();
// });
// Form validation (har field par)
(function () {
  var form = document.getElementById("supportForm");
  var result = document.getElementById("supResult");

  var rules = {
    supName: { err: "errSupName", test: function (v) {
      if (!v) return "Please enter your name.";
      if (v.length < 3) return "Name must be at least 3 letters.";
      if (!/^[A-Za-z\s.'-]+$/.test(v)) return "Name can contain letters only.";
      return "";
    }},
    supEmail: { err: "errSupEmail", test: function (v) {
      if (!v) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v)) return "Please enter a valid email (e.g. name@mail.com).";
      return "";
    }},
    supPhone: { err: "errSupPhone", test: function (v) {
      if (!v) return "Please enter your phone number.";
      if (!/^\+?[0-9\s-]+$/.test(v)) return "Phone number can contain digits only.";
      var d = v.replace(/\D/g, "").length;
      if (d < 10 || d > 13) return "Phone number must be 10 to 13 digits.";
      return "";
    }},
    supService: { err: "errSupService", test: function (v) {
      return v ? "" : "Please select a service.";
    }},
    supMsg: { err: "errSupMsg", test: function (v) {
      if (!v) return "Please describe the watch brand, model and problem.";
      if (v.length < 10) return "Message must be at least 10 characters.";
      if (v.length > 500) return "Message must be under 500 characters.";
      return "";
    }}
  };

  function check(id) {
    var el = document.getElementById(id);
    var msg = rules[id].test(el.value.trim());
    var errEl = document.getElementById(rules[id].err);
    if (!errEl) {
      errEl = document.createElement("small");
      errEl.className = "sup-error";
      errEl.id = rules[id].err;
      errEl.style.cssText = "display:block;color:#ff8d98;font-size:12px;margin:-2px 0 8px;";
      el.insertAdjacentElement("afterend", errEl);
    }
    errEl.textContent = msg;
    errEl.style.display = msg ? "block" : "none";
    el.classList.toggle("is-invalid", !!msg);
    return !msg;
  }

  Object.keys(rules).forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener("blur", function () { check(id); });
    el.addEventListener("input", function () { if (el.classList.contains("is-invalid")) check(id); });
    el.addEventListener("change", function () { check(id); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true, first = null;
    Object.keys(rules).forEach(function (id) {
      if (!check(id)) { ok = false; if (!first) first = id; }
    });
    result.textContent = "";
    var span = document.createElement("span");
    if (!ok) {
      span.className = "text-danger";
      span.textContent = "Please correct the highlighted fields.";
      result.appendChild(span);
      document.getElementById(first).focus();
      return;
    }
    span.className = "text-success";
    span.textContent = "Thank you, " + document.getElementById("supName").value.trim() + "! Your " +
      document.getElementById("supService").value + " request has been received. We will contact you soon.";
    result.appendChild(span);
    form.reset();
    form.querySelectorAll(".is-invalid").forEach(function (x) { x.classList.remove("is-invalid"); });
    form.querySelectorAll(".sup-error").forEach(function (x) { x.textContent = ""; });
  });
})();
// =====================================
// ALBERTO CLOCKS - SUPPORT FEATURES
// =====================================

$(document).ready(function () {

    // =====================================
    // 1. REPAIR COST ESTIMATOR
    // =====================================

    $('#repairEstimatorForm').on('submit', function (e) {

        e.preventDefault();

        var watchType = $('#repairWatchType').val();
        var service = $('#repairService').val();
        var condition = $('#repairCondition').val();

        // Demo base prices in Pakistani Rupees
        var servicePrices = {
            battery: 1500,
            glass: 3500,
            cleaning: 2000,
            strap: 2500,
            mechanical: 6000,
            water: 1800
        };

        var watchMultipliers = {
            automatic: 1.2,
            quartz: 1,
            smart: 1.3,
            luxury: 1.6
        };

        var conditionMultipliers = {
            normal: 1,
            moderate: 1.3,
            severe: 1.6
        };

        if (!watchType || !service || !condition) {
            return;
        }

        var basePrice = servicePrices[service];

        var totalPrice = basePrice *
            watchMultipliers[watchType] *
            conditionMultipliers[condition];

        // Show an estimated price range
        var minimumPrice = Math.round(totalPrice * 0.85);
        var maximumPrice = Math.round(totalPrice * 1.15);

        function formatPrice(price) {
            return 'PKR ' + Math.round(price).toLocaleString('en-PK');
        }

        $('#repairPrice').text(
            formatPrice(minimumPrice) + ' - ' + formatPrice(maximumPrice)
        );

        $('#repairEstimateMessage').text(
            'This is an estimated price range. Final charges depend on physical inspection and spare parts availability.'
        );

        $('#repairEstimateResult')
            .stop(true, true)
            .fadeIn(500);

    });


    // =====================================
    // 2. LIVE CHAT OPEN / CLOSE
    // =====================================

    $('#chatToggle').on('click', function () {
        $('#chatBox').stop(true, true).fadeToggle(300);
    });

    $('#chatClose').on('click', function () {
        $('#chatBox').stop(true, true).fadeOut(300);
    });


    // =====================================
    // 3. CHAT MESSAGE FUNCTION
    // =====================================

    function addChatMessage(message, type) {

        var messageElement = $('<div>')
            .addClass('chat-message')
            .addClass(type === 'user' ? 'user-message' : 'bot-message')
            .text(message);

        $('#chatMessages').append(messageElement);

        $('#chatMessages').scrollTop(
            $('#chatMessages')[0].scrollHeight
        );
    }


    // =====================================
    // 4. ALBERTO SUPPORT BOT RESPONSES
    // =====================================

    function getBotResponse(message) {

        var msg = message.toLowerCase();

        if (msg.includes('repair') || msg.includes('service')) {

            return 'We offer battery replacement, glass replacement, watch cleaning, strap replacement and mechanical repair. You can also use our Repair Cost Estimator.';

        } else if (msg.includes('price') || msg.includes('cost')) {

            return 'You can estimate your repair cost using our Repair Cost Estimator. Select your watch type, repair service and watch condition to get an estimated price range.';

        } else if (msg.includes('warranty')) {

            return 'Our warranty information depends on the watch model and purchase terms. Please contact our support team for warranty assistance.';

        } else if (msg.includes('hello') || msg.includes('hi')) {

            return 'Hello! Welcome to Alberto Clocks. How may I assist you today?';

        } else if (msg.includes('thank')) {

            return 'You are welcome! Thank you for choosing Alberto Clocks.';

        } else if (msg.includes('watch')) {

            return 'We offer luxury, classic, automatic, quartz and smart watches. Explore our Products section to discover our collection.';

        } else if (msg.includes('appointment') || msg.includes('booking')) {

            return 'For repair appointments, please contact our support team or use the available contact form.';

        } else {

            return 'Thank you for contacting Alberto Clocks! For more assistance, please use our Support Form or contact our customer support team.';

        }

    }


    // =====================================
    // 5. SEND CHAT MESSAGE
    // =====================================

    $('#chatForm').on('submit', function (e) {

        e.preventDefault();

        var userMessage = $('#chatInput').val().trim();

        if (userMessage === '') {
            return;
        }

        addChatMessage(userMessage, 'user');

        $('#chatInput').val('');

        var botResponse = getBotResponse(userMessage);

        // Demo assistant response
        setTimeout(function () {
            addChatMessage(botResponse, 'bot');
        }, 600);

    });


    // =====================================
    // 6. QUICK REPLY BUTTONS
    // =====================================

    $('.quick-reply').on('click', function () {

        var message = $(this).data('message');

        addChatMessage(message, 'user');

        var response = getBotResponse(message);

        setTimeout(function () {
            addChatMessage(response, 'bot');
        }, 600);

    });

});
