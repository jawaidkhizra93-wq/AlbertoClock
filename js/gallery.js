
$(document).ready(function () {

    // =====================================
    // ALBERTO CLOCKS - 12 GALLERY IMAGES
    // =====================================


var galleryImages = [

    // MEN'S WATCHES
    { src: "images/gallery/gallery-watch-02.jpg", title: "Premium Silver Watch", category: "men" },
    { src: "images/gallery/gallery-watch-03.jpg", title: "Black Luxury Watch", category: "men" },
    { src: "images/gallery/gallery-watch-04.jpg", title: "Golden Blue Watch", category: "men" },
    { src: "images/gallery/gallery-watch-05.jpg", title: "Classic Blue Watch", category: "men" },
    { src: "images/gallery/gallery-watch-06.jpg", title: "Black Designer Watch", category: "men" },
    { src: "images/gallery/gallery-watch-07.jpg", title: "Golden Premium Watch", category: "men" },
    { src: "images/gallery/black watch.jpg", title: "Black Men's Watch", category: "men" },
    { src: "images/gallery/golden watch.jpg", title: "Golden Men's Watch", category: "men" },
    { src: "images/gallery/silver watch.jpg", title: "Silver Men's Watch", category: "men" },
    { src: "images/gallery/mans.jpg", title: "Men's Collection", category: "men" },

    // WOMEN'S WATCHES
    { src: "images/gallery/gallery-watch-09.jpg", title: "Rose Gold Watch", category: "women" },
    { src: "images/gallery/gallery-watch-10.jpg", title: "Golden Women's Watch", category: "women" },
    { src: "images/gallery/gallery-watch-11.jpg", title: "Silver Elegant Watch", category: "women" },
    { src: "images/gallery/gallery-watch-12.jpg", title: "Pink Luxury Watch", category: "women" },
    { src: "images/gallery/gallery-watch-13.jpg", title: "Diamond Silver Watch", category: "women" },
    { src: "images/gallery/gallery-watch-14.jpg", title: "Golden Rose Watch", category: "women" },
    { src: "images/gallery/black women.jpg", title: "Black Women's Watch", category: "women" },
    { src: "images/gallery/golden women.jpg", title: "Golden Women's Collection", category: "women" },
    { src: "images/gallery/silver women.jpg", title: "Silver Women's Watch", category: "women" },
    { src: "images/gallery/white women.jpg", title: "White Elegant Watch", category: "women" },

    // SMART WATCHES
    { src: "images/gallery/gallery-watch-16.jpg", title: "Black Smart Watch", category: "smart" },
    { src: "images/gallery/gallery-watch-17.jpg", title: "Modern Smart Watch", category: "smart" },
    { src: "images/gallery/gallery-watch-18.jpg", title: "Premium Black Smart Watch", category: "smart" },
    { src: "images/gallery/gallery-watch-19.jpg", title: "Sport Smart Watch", category: "smart" },
    { src: "images/gallery/gallery-watch-20.jpg", title: "Pink Smart Watch", category: "smart" },
    { src: "images/gallery/gallery-watch-21.jpg", title: "Fitness Smart Watch", category: "smart" },
    { src: "images/gallery/black smart.jpg", title: "Black Fitness Watch", category: "smart" },
    { src: "images/gallery/golden smart.jpg", title: "Golden Smart Watch", category: "smart" },
    { src: "images/gallery/silver smart.jpg", title: "Silver Smart Watch", category: "smart" },
    { src: "images/gallery/mix smart.jpg", title: "Smart Watch Collection", category: "smart" }

];

    // var galleryImages = [

    //     // MEN'S WATCHES
    //     {
    //         src: "images/gallery/gallery-watch-01.jpg",
    //         title: "Classic Luxury Watch",
    //         category: "men"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-02.jpg",
    //         title: "Premium Silver Watch",
    //         category: "men"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-03.jpg",
    //         title: "Golden Men's Watch",
    //         category: "men"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-04.jpg",
    //         title: "Modern Stylish Watch",
    //         category: "men"
    //     },

    //     // WOMEN'S WATCHES
    //     {
    //         src: "images/gallery/gallery-watch-05.jpg",
    //         title: "Elegant Rose Gold Watch",
    //         category: "women"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-06.jpg",
    //         title: "Diamond Luxury Watch",
    //         category: "women"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-07.jpg",
    //         title: "Elegant Silver Watch",
    //         category: "women"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-08.jpg",
    //         title: "Golden Fashion Watch",
    //         category: "women"
    //     },

    //     // SMART WATCHES
    //     {
    //         src: "images/gallery/gallery-watch-09.jpg",
    //         title: "Black Smart Watch",
    //         category: "smart"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-10.jpg",
    //         title: "Modern Pink Smart Watch",
    //         category: "smart"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-11.jpg",
    //         title: "Fitness Smart Watch",
    //         category: "smart"
    //     },
    //     {
    //         src: "images/gallery/gallery-watch-12.jpg",
    //         title: "Premium Sport Watch",
    //         category: "smart"
    //     }

    // ];


    // // =====================================
    // // GALLERY SETTINGS
    // // =====================================

    var currentIndex = 0;
    var currentFilter = "all";
    var showAllImages = false;
    var visibleImages = 8;


    // =====================================
    // DISPLAY GALLERY
    // =====================================

    function showGallery(filter) {

        currentFilter = filter;

        var filteredImages = [];

        $.each(galleryImages, function (index, watch) {

            if (filter === "all" || watch.category === filter) {

                filteredImages.push({
                    image: watch,
                    index: index
                });

            }

        });

        var imagesToShow = showAllImages
            ? filteredImages
            : filteredImages.slice(0, visibleImages);

        var html = "";

        $.each(imagesToShow, function (i, item) {

            html += `
               <div class="col-6 col-md-4 col-lg-3 gallery-item reveal">
                    <div class="gallery-card">

                        <img
                            src="${item.image.src}"
                            alt="${item.image.title}"
                            class="gallery-image"
                            data-index="${item.index}"
                        >

                        <div class="gallery-caption">
                            <h5>${item.image.title}</h5>
                        </div>

                    </div>
                </div>
            `;

        });

        $("#galleryGrid").hide().html(html).fadeIn(500);
        if (window.albertoReveal) { window.albertoReveal($("#galleryGrid .reveal")); }


        // SEE MORE BUTTON

        if (filteredImages.length <= visibleImages) {

            $("#gallerySeeMore").hide();

        } else {

            $("#gallerySeeMore").show();

            $("#gallerySeeMore").text(
                showAllImages ? "See Less" : "See More"
            );

        }

    }


    // =====================================
    // INITIAL GALLERY LOAD
    // =====================================

    showGallery("all");


    // =====================================
    // CATEGORY FILTERS
    // =====================================

    $(".gallery-filter").on("click", function () {

        $(".gallery-filter").removeClass("active");

        $(this).addClass("active");

        showAllImages = false;

        var filter = $(this).data("filter");

        showGallery(filter);

    });


    // =====================================
    // SEE MORE / SEE LESS
    // =====================================

    $("#gallerySeeMore").on("click", function () {

        showAllImages = !showAllImages;

        showGallery(currentFilter);

    });


    // =====================================
    // OPEN LIGHTBOX
    // =====================================

    $("#galleryGrid").on("click", ".gallery-image", function () {

        currentIndex = parseInt($(this).attr("data-index"));

        openLightbox(currentIndex);

    });


    function openLightbox(index) {

        currentIndex = index;

        var watch = galleryImages[currentIndex];

        $("#lightboxImg").attr("src", watch.src);

        $("#lightboxTitle").text(watch.title);

        $("#lightboxCount").text(
            (currentIndex + 1) + " / " + galleryImages.length
        );

        $("#lightbox").css("display", "flex").hide().fadeIn(300);

    }


    // =====================================
    // CLOSE LIGHTBOX
    // =====================================

    $("#lightboxClose").on("click", function () {

        $("#lightbox").fadeOut(300);

    });


    $("#lightbox").on("click", function (e) {

        if (e.target.id === "lightbox") {

            $("#lightbox").fadeOut(300);

        }

    });


    // =====================================
    // NEXT IMAGE
    // =====================================

    $("#lightboxNext").on("click", function () {

        currentIndex++;

        if (currentIndex >= galleryImages.length) {
            currentIndex = 0;
        }

        openLightbox(currentIndex);

    });


    // =====================================
    // PREVIOUS IMAGE
    // =====================================

    $("#lightboxPrev").on("click", function () {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = galleryImages.length - 1;
        }

        openLightbox(currentIndex);

    });


    // =====================================
    // KEYBOARD CONTROLS
    // =====================================

    $(document).on("keydown", function (e) {

        if ($("#lightbox").is(":visible")) {

            if (e.key === "Escape") {
                $("#lightbox").fadeOut(300);
            }

            if (e.key === "ArrowRight") {
                $("#lightboxNext").click();
            }

            if (e.key === "ArrowLeft") {
                $("#lightboxPrev").click();
            }

        }

    });

});
