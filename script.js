$(document).ready(function(){
 
    $("#button").hover(function(){
        $(".container1").toggleClass("color");
    });
});
$(document).ready(function(){

  $('img').click(function() {

    if ( $(this).position().left > 100 ) {
      $(this).animate({ left: "-=100px" }, 'fast');
    } else {
      $(this).animate({ left: "+=100px" }, 'fast');
    }

  });

});


// Page2 // 

$(document).ready(function() {
  $("#go").click(function(){
    var dest = parseInt($("#block").css("margin-left").replace("px", "")) + 100;
    if (dest > 500) {
      $("#block").animate({
        marginLeft: "10px"
      }, 500 );
    } else {
      $("#block").animate({
        marginLeft: dest + "px"
      }, 500 );
    }
  });
});