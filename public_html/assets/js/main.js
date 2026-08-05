

// swiper 
(function () {
    const swiper = new Swiper('#partner-swiper', {
        loop: true,
        speed: 1000,
        autoplay: {
            delay: 2000,
        },
        slidesPerView: 2,
        spaceBetween: 30,
        navigation: {
            nextEl: '.partner_slide .swiper-button-next',
            prevEl: '.partner_slide .swiper-button-prev',
        },

        breakpoints: {
            450: {
                slidesPerView: 3,
                spaceBetween: 40,
            },
            650: {
                slidesPerView: 4,
                spaceBetween: 40,
            },
            768: {
                slidesPerView: 5,
                spaceBetween: 40,
            },
            1230: {
                slidesPerView: 6,
                spaceBetween: 60,
            },
            1430: {
                slidesPerView: 6,
                spaceBetween: 80,
            },
        },
    });
})();