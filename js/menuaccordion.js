$('.toggle').click(function(e) {
  	e.preventDefault(); //blocca href nativo del click

    const mediaQuery = window.matchMedia('(max-width: 1184px)')
  
    //var $this = $(this);
    if (mediaQuery.matches) {
        if ($(this).next().hasClass('show')) {
            $(this).next().removeClass('show');
            $(this).next().slideUp(350);
            $(this).find('img.ico_down').removeClass('rotate');
        } else {
            $(this).parent().parent().find('li .inner').removeClass('show');
            $(this).parent().parent().find('li .inner').slideUp(350);
            $(this).next().toggleClass('show');
            $(this).next().slideToggle(350);
            $(this).find('img.ico_down').toggleClass('rotate');
        }
    }
});