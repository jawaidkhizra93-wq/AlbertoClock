
$(document).ready(function () {

    // =========================================
    // ALBERTO CLOCKS - TECHNOLOGY FILTERS
    // =========================================

    $('.tech-filters .btn').on('click', function () {

        $('.tech-filters .btn').removeClass('active');
        $(this).addClass('active');

        var filter = $(this).data('filter');

        if (filter === 'all') {

            $('.tech-item').stop(true, true).fadeIn(400);

        } else {

            $('.tech-item').stop(true, true).hide();

            $('.tech-item[data-tech="' + filter + '"]')
                .stop(true, true)
                .fadeIn(400);

        }

    });


    // =========================================
    // TECHNOLOGY DETAILS INFORMATION
    // =========================================

    var technologyDetails = {

        automatic: {
            title: "Automatic Movement",
            icon: "⌚",
            description: "Automatic watches use the natural movement of the wearer's wrist to wind their internal mainspring.",
            working: "A rotor moves with wrist motion and winds the mainspring.",
            advantage: "No regular battery replacement is required.",
            suitable: "Watch lovers who appreciate traditional mechanical engineering."
        },

        quartz: {
            title: "Quartz Technology",
            icon: "⚙",
            description: "Quartz watches use an electronic circuit and a quartz crystal to maintain accurate time.",
            working: "A battery powers the circuit, which uses crystal vibrations to measure time.",
            advantage: "Accurate, reliable and easy to maintain.",
            suitable: "People looking for an accurate and convenient everyday watch."
        },

        eco: {
            title: "Eco-Drive Technology",
            icon: "☀",
            description: "Eco-Drive watches convert light from natural or artificial sources into electrical energy.",
            working: "A solar cell converts light into energy stored in a rechargeable cell.",
            advantage: "Reduces the need for regular battery replacement.",
            suitable: "People who prefer convenient and light-powered watches."
        },

        smart: {
            title: "Smartwatch Technology",
            icon: "📱",
            description: "Smartwatches combine timekeeping with digital features and smart connectivity.",
            working: "Electronic sensors and software provide notifications, fitness tracking and other functions.",
            advantage: "Offers useful digital features and connectivity.",
            suitable: "People who enjoy modern technology and connected devices."
        },

        mechanical: {
            title: "Mechanical Movement",
            icon: "⚙",
            description: "Mechanical watches use an intricate arrangement of gears, springs and other components to measure time without an electronic battery-powered movement.",
            working: "A wound mainspring releases energy through a series of gears and an escapement.",
            advantage: "Traditional craftsmanship and detailed mechanical engineering.",
            suitable: "People who appreciate classic watchmaking."
        },

        tourbillon: {
            title: "Tourbillon Movement",
            icon: "✧",
            description: "A tourbillon is an advanced mechanical mechanism developed to reduce the effects of gravity on a watch's timekeeping.",
            working: "It places the escapement and balance wheel inside a rotating cage.",
            advantage: "Showcases advanced engineering and watchmaking craftsmanship.",
            suitable: "Collectors and enthusiasts of luxury mechanical watches."
        },

        skeleton: {
            title: "Skeleton Technology",
            icon: "◉",
            description: "Skeleton watches reveal their internal mechanical components through an open-worked dial and sometimes a transparent case back.",
            working: "The movement is designed with selected parts exposed so the internal mechanism can be viewed.",
            advantage: "Displays the beauty of mechanical watchmaking.",
            suitable: "People who appreciate artistic and detailed watch designs."
        },

        chronograph: {
            title: "Chronograph Technology",
            icon: "◷",
            description: "A chronograph is a watch function that allows users to measure elapsed time using a stopwatch mechanism.",
            working: "Dedicated pushers control the start, stop and reset functions.",
            advantage: "Useful for measuring time intervals and activities.",
            suitable: "People who enjoy sports, timing activities and multifunction watches."
        }

    };


    // =========================================
    // ADD EXPLORE DETAILS BUTTON TO ALL CARDS
    // =========================================

    $('.tech-item').each(function () {

        var card = $(this);

        var techName = card.attr('data-tech');

        var cardBody = card.find('.card-body');

        if (
            technologyDetails[techName] &&
            card.find('.tech-detail-btn').length === 0
        ) {

            cardBody.append(
                '<button type="button" class="btn btn-silver btn-sm tech-detail-btn mt-2" data-tech-detail="' +
                techName +
                '">Explore Details</button>'
            );

        }

    });


    // =========================================
    // CREATE TECHNOLOGY DETAILS POPUP
    // =========================================

    if ($('#technologyDetailModal').length === 0) {

        $('body').append(`

            <div class="modal fade" id="technologyDetailModal"
                 tabindex="-1"
                 aria-labelledby="technologyDetailTitle"
                 aria-hidden="true">

                <div class="modal-dialog modal-dialog-centered modal-lg">

                    <div class="modal-content tech-detail-modal">

                        <div class="modal-header">

                            <h5 class="modal-title" id="technologyDetailTitle">
                                Technology Details
                            </h5>

                            <button type="button"
                                    class="btn-close btn-close-white"
                                    data-bs-dismiss="modal"
                                    aria-label="Close">
                            </button>

                        </div>

                        <div class="modal-body">

                            <div class="text-center mb-4">

                                <div class="tech-modal-icon"
                                     id="techModalIcon">⌚</div>

                                <h3 id="techModalHeading"></h3>

                            </div>

                            <p id="techModalDescription"
                               class="tech-modal-description"></p>

                            <div class="tech-modal-info">

                                <div class="tech-modal-info-item">
                                    <h6>⚙ How It Works</h6>
                                    <p id="techModalWorking"></p>
                                </div>

                                <div class="tech-modal-info-item">
                                    <h6>✦ Main Advantage</h6>
                                    <p id="techModalAdvantage"></p>
                                </div>

                                <div class="tech-modal-info-item">
                                    <h6>⌚ Best For</h6>
                                    <p id="techModalSuitable"></p>
                                </div>

                            </div>

                        </div>

                        <div class="modal-footer">

                            <button type="button"
                                    class="btn btn-silver"
                                    data-bs-dismiss="modal">
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        `);

    }


    // =========================================
    // EXPLORE TECHNOLOGY BUTTON CLICK
    // =========================================

    $(document).on('click', '.tech-detail-btn', function () {

        var selectedTech = $(this).attr('data-tech-detail');

        var tech = technologyDetails[selectedTech];

        if (!tech) {
            return;
        }

        $('#technologyDetailTitle').text(tech.title);

        $('#techModalIcon').text(tech.icon);

        $('#techModalHeading').text(tech.title);

        $('#techModalDescription').text(tech.description);

        $('#techModalWorking').text(tech.working);

        $('#techModalAdvantage').text(tech.advantage);

        $('#techModalSuitable').text(tech.suitable);

        var modalElement = document.getElementById(
            'technologyDetailModal'
        );

        var modal = bootstrap.Modal.getOrCreateInstance(modalElement);

        modal.show();

    });


    // =========================================
    // END TECHNOLOGY SECTION
    // =========================================

});


// =========================================
// ALBERTO CLOCKS - EXPLORE WATCH PARTS
// =========================================

$(document).ready(function () {

    var watchParts = {

        dial: {
            icon: "⌚",
            title: "Dial",
            description: "The dial is the face of the watch. It displays the time through hour markers and gives the watch its unique appearance.",
            function: "Displays the time clearly",
            material: "Metal, enamel and protective finishing",
            design: "Elegant and sophisticated"
        },

        bezel: {
            icon: "◉",
            title: "Bezel",
            description: "The bezel is the outer ring surrounding the watch dial. It protects the watch face and adds to its overall design.",
            function: "Surrounds and protects the dial",
            material: "Stainless steel or ceramic",
            design: "Polished and stylish"
        },

        crown: {
            icon: "⚙",
            title: "Crown",
            description: "The crown is a small control on the side of the watch. It is commonly used to set the time and date.",
            function: "Sets time and date",
            material: "Stainless steel",
            design: "Compact and functional"
        },

        hands: {
            icon: "◷",
            title: "Watch Hands",
            description: "Watch hands move across the dial to indicate hours, minutes and sometimes seconds.",
            function: "Indicates hours, minutes and seconds",
            material: "Metal",
            design: "Precise and easy to read"
        },

        case: {
            icon: "▣",
            title: "Watch Case",
            description: "The case is the main outer body of a watch. It holds and protects the internal components.",
            function: "Protects internal watch components",
            material: "Stainless steel or other metals",
            design: "Strong and durable"
        },

        strap: {
            icon: "▤",
            title: "Watch Strap",
            description: "The strap holds the watch securely on the wrist. It also contributes to the comfort and appearance of the watch.",
            function: "Keeps the watch on the wrist",
            material: "Leather, stainless steel or silicone",
            design: "Comfortable and stylish"
        }

    };


    // Display selected watch part

    function showWatchPart(partName) {

        var part = watchParts[partName];

        if (!part) {
            return;
        }

        $("#partIcon").text(part.icon);
        $("#partTitle").text(part.title);
        $("#partDescription").text(part.description);
        $("#partFunction").text(part.function);
        $("#partMaterial").text(part.material);
        $("#partDesign").text(part.design);

        $(".watch-hotspot, .part-nav-btn").removeClass("active");

        $('.watch-hotspot[data-part="' + partName + '"]').addClass("active");

        $('.part-nav-btn[data-part="' + partName + '"]').addClass("active");

    }


    // Watch image hotspots

    $(".watch-hotspot").on("click", function () {

        var selectedPart = $(this).data("part");

        showWatchPart(selectedPart);

    });


    // Bottom navigation buttons

    $(".part-nav-btn").on("click", function () {

        var selectedPart = $(this).data("part");

        showWatchPart(selectedPart);

    });


    // Show Dial by default

    showWatchPart("dial");

});
