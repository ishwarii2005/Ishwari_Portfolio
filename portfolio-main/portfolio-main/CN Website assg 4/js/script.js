 $(document).ready(function() {
    // Add smooth scrolling to all links
    $("a").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });
    
    // Add animation to cards on hover
    $('.card').hover(
        function() {
            $(this).addClass('shadow-lg');
        }, 
        function() {
            $(this).removeClass('shadow-lg');
        }
    );
    
    // Add parallax effect to hero section
    $(window).scroll(function() {
        var scroll = $(window).scrollTop();
        $(".hero-overlay").css({
            'transform': 'translateY(' + (scroll / 3) + 'px)'
        });
    });
    
    // Add animation to tech tags
    $('.tech-tag').hover(
        function() {
            $(this).css({
                'background-color': 'var(--primary-color)',
                'color': 'white'
            });
        }, 
        function() {
            $(this).css({
                'background-color': '#e9ecef',
                'color': '#333'
            });
        }
    );
    
    // Add animation to hexagons
    $('.hexagon').each(function(index) {
        $(this).css({
            'animation-delay': (index * 0.2) + 's'
        });
    });
    
    // Add animation to timeline items
    $('.timeline-item, .education-item').each(function(index) {
        $(this).css({
            'animation-delay': (index * 0.2) + 's'
        });
        $(this).addClass('animate__animated animate__fadeInUp');
    });
    
    // Add animation to certification cards
    $('.certification-card').each(function(index) {
        $(this).css({
            'animation-delay': (index * 0.1) + 's'
        });
        $(this).addClass('animate__animated animate__fadeInUp');
    });
});