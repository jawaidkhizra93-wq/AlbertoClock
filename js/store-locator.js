/* ================= STORE LOCATOR ================= */

$(document).ready(function () {

    // Search and City Filter
    function filterStores() {

        let searchValue = $("#storeSearch").val().toLowerCase().trim();
        let cityValue = $("#cityFilter").val().toLowerCase();

        let visibleStores = 0;

        $(".store-card").each(function () {

            let storeName = $(this).data("name").toLowerCase();
            let storeCity = $(this).data("city").toLowerCase();

            let matchesSearch = storeName.includes(searchValue);
            let matchesCity = (cityValue === "all" || storeCity === cityValue);

            if (matchesSearch && matchesCity) {

                $(this).fadeIn(300);
                visibleStores++;

            } else {

                $(this).fadeOut(200);

            }

        });

        // No Store Found Message
        if (visibleStores === 0) {

            $("#noStoreMessage").fadeIn(300);

        } else {

            $("#noStoreMessage").hide();

        }

    }


    // Search Function
    $("#storeSearch").on("input", function () {

        filterStores();

    });


    // City Filter Function
    $("#cityFilter").on("change", function () {

        filterStores();

    });


    // View on Map Function
    $(".view-map-btn").on("click", function () {

        let latitude = $(this).data("lat");
        let longitude = $(this).data("lng");
        let storeName = $(this).data("name");

        let mapURL = "https://maps.google.com/maps?q="
                     + latitude + "," + longitude
                     + "&t=&z=15&ie=UTF8&iwloc=&output=embed";

        $("#storeMap").attr("src", mapURL);

        $(".map-heading").text(storeName + " Location");

        // Scroll to Map
        $("html, body").animate({

            scrollTop: $("#storeMap").offset().top - 100

        }, 700);

    });


    // Initial Map Heading
    $(".map-heading").text("Karachi Store Location");


});

/* ============== END STORE LOCATOR ============== */