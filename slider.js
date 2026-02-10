 
 
 
 
 var swiper = new Swiper(".brandSwiper", {
                    slidesPerView: 4,
                    spaceBetween: 20,
                    loop: true,
                    speed: 1200,
                    autoplay: {
                        delay: 2500,
                        disableOnInteraction: false,
                    },
                    pagination: {
                        el: ".swiper-pagination",
                        clickable: true,
                    },
                    breakpoints: {
                        0: { slidesPerView: 1 },
                        576: { slidesPerView: 2 },
                        992: { slidesPerView: 4 }
                    }
                });