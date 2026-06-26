$(document).ready(function() {
    var header = $("header");
    var previousScroll = 1;
    var $screenWidth = window.innerWidth;
    function handleHeader () {
        $(document).on('click', "header .centara--hamburger", function() {
            $(this).toggleClass("open");
            header.toggleClass("open");
            $("body").toggleClass("menu-open");
            $('header > .mobile--menu').toggleClass("active")
        })
        window.onscroll = function () {
            scrollMenu();
        };
        function scrollMenu() {
            if(window.pageYOffset > 0){
                header.addClass("sticky-menu-header");
            } else {
                header.removeClass("sticky-menu-header");
            }
             var currentScroll = $(this).scrollTop();
            if(window.pageYOffset > 0){
                header.addClass("sticky-menu-header");
            } else {
                header.removeClass("sticky-menu-header");
            }

            if (currentScroll > previousScroll) {
                $("header").addClass("hide-menu");
                $('.featured_centara_brand').addClass('is-hide');
            } else {
                $("header").removeClass("hide-menu");
                $('.featured_centara_brand').removeClass('is-hide');
            }

            previousScroll = currentScroll;

            if (currentScroll < 180) {
                $("header").removeClass("hide-menu");
                $('.featured_centara_brand').removeClass('is-hide');
            }

            if ($(".mobile--menu").hasClass("animate-menu-mb")) {
                $("header").removeClass("hide-menu");
            }
        }
        scrollMenu();
    }
    $(document).on('click', function (e) {
        var $container = $("#block-centara-main-ghspostlogin");
        var $container2 = $(".get-more__prelogin");
        if (!$container.is(e.target) && $container.has(e.target).length === 0) {
            $("#block-centara-main-ghspostlogin .post-login").removeClass("show");
        }
        if( !$container2.is(e.target) && $container2.has(e.target).length === 0 ) {
            $(".get-more__prelogin .pre-login").removeClass("show");
        }
    });

    $(document).on('click','.mobile--menu .get-more .post-login_info', function(){
        $('.pre-login-popup-mobile').addClass('show')
    });
    $(document).on('click','.pre-login-popup-mobile .back-button', function(){
        $('.pre-login-popup-mobile').removeClass('show')
    });
    $(document).on('click','.mobile--menu .language-title', function(){
        $('.mobile-lang-popup').addClass('show');
    });
    $(document).on('click','.mobile-lang-popup .back-button .back-button__close', function(){
        $('.mobile-lang-popup').removeClass('show');
    });
    $(document).on('click','.mobile--menu .view--currency', function(){
        $('.mobile-currency-popup').addClass('show');
    });
    $(document).on('click','.mobile-currency-popup .back-button .icon__wrapper', function(){
        $('.mobile-currency-popup').removeClass('show');
    });
    $(document).on('click','.nav-profile-toggle button', function(){
        $(this).toggleClass('active');
        $(this).parents('.main-content').toggleClass('show-nav');
        $('.nav-profile-wrapper').slideToggle(300);
    });
    function rangeSliderCustom() {
        const nightEl = document.querySelector('#progress-bar-night');
        if (nightEl) {
            rangeSlider(nightEl, {
                min: 0,
                max: 15,
                value: [0, 0],
                thumbsDisabled: [true, false],
                rangeSlideDisabled: true,
                onInput: function (value) {
                    const display = $("#number-current-night");
                    if (display.length) display.html(value[1]);
                }
            });
        }
        const pointEl = document.querySelector('#progress-bar-point');
        if (pointEl) {
            rangeSlider(pointEl, {
                min: 300,
                max: 7500,
                value: [300, 300],
                thumbsDisabled: [true, false],
                rangeSlideDisabled: true,
                onInput: function (value) {
                    const display = $("#number-current-point");
                    if (display.length) display.html(value[1]);
                }
            });
        }
    }

    setTimeout(function() {
        rangeSliderCustom();
    }, 300);
    function highlightActiveLink() {
        const path = window.location.pathname.split("/").pop();
        const prefix = path.split(".html")[0];
        // console.log(prefix)
        $('a[data-link]').each(function () {
            if ($(this).data('link') === prefix) {
                $(this).addClass('active');
                $('.nav-profile-toggle button span').text($(this).text().trim())
            }
        });
    }

    highlightActiveLink();

    const observer = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
            if ($(node).is('a[data-link]') || $(node).find('a[data-link]').length > 0) {
            highlightActiveLink();
            }
        });
        });
    });

    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(function() {
        $('#edit-language').select2();
        $('#edit-currency').select2();
        $(document).on("click", "#block-centara-main-ghspostlogin .post-login_info", function() {
            $(this).parents('.get-more').find(".post-login").toggleClass("show");
        })
        $(document).on("click", ".get-more__prelogin .title", function() {
            $(this).siblings(".pre-login").toggleClass("show");
        })
        $(document).on("click", ".get-more__prelogin .back-button", function() {
            $(this).parent(".pre-login").toggleClass("show");
        })
        $(document).on("click", "header .mobile--menu .menu--main .menu-level-0 > .menu-item.nesting > span", function() {
            $(this).siblings("div").slideToggle(300);
            $(this).toggleClass('active')
        })
        $(document).on("click", ".mfp-content .btn-cancel", function() {
            if (jQuery.magnificPopup) {
                jQuery.magnificPopup.close();
            }
        })
        $('.login-button').magnificPopup({
            type: 'inline',
            closeOnBgClick: true,
            mainClass: 'custom-popup-overlay',
            callbacks: {
                
                open: function () {
                    $('.get-more__prelogin .pre-login').removeClass('show');
                }
            }
        });
        
        $('.currency-button,.language-button,.transfer-points').magnificPopup({
            type: 'inline',
            closeOnBgClick: true,
            
        });
        
        $("#progress-bar-night").length && rangeSliderCustom();
        handleHeader();
    },500);
    
    $(document).on('input', '.js-password-input', function() {
        var input = $(this);
        var eye = input.siblings('.js-toggle-eye');
        
        if (input.val().length > 0) {
            eye.show();
        } else {
            eye.hide();
        }
    });
    $(document).on("click", ".toggle-password", function () {
        $(this).toggleClass('show');
        var passwordInput = $(this).parents('.form-group').find('input').get(0);
        var  isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
    })
    $(document).on("click", ".number-spinner .spinner-btn", function () {
        const input = $(this)
            .closest(".number-field")
            .find(".number-input")[0];
        if ($(this).hasClass("up")) {
            input.stepUp();
        } else {
            input.stepDown();
        }
    });
    $(document).on('click', '.tab-header .tab-item', function(e) {
        e.preventDefault();
        var target = $(this).attr('data-target');

        $('.tab-item').removeClass('active');
        $(this).addClass('active');
        
        $('.tab-content').removeClass('active').hide(); 
        $(target).addClass('active').fadeIn(200); 
   });
    $(window).bind('resize', function(){
        if ($screenWidth != window.innerWidth) {
            $screenWidth = window.innerWidth;
            $('.nav-profile-wrapper').removeAttr('style');
            $('.main-content').removeClass('show-nav');
            $('.nav-profile-toggle button').removeClass('active');
        }

    })
    $(document).ready(function() {
        $(document).on('click', '.accordion-toggle', function(e) {
            e.preventDefault();
            $(this).toggleClass('open');
            $(this).next('.accordion-body').stop(true, true).slideToggle(350);
        });
        $('.accordion-body').hide().removeClass('open');
        $('.accordion-toggle').removeClass('open');
    });
})

