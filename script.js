//-----------------START JQUERY IN JS------------------------------------------------------------------------------

// $(document).ready(function(){
//     $("button").click(function(){
//     $("p").hide();
// });
// });
//-----------Jqery using(id)selector-------------------------------------------------------------------------------

// $(document).ready(function(){
//     $("button").click(function(){
//     $("#para").hide();
// });
// });
//-------------Jquery(Hide & Show)---------------------------------------------------------------------------------

// $(document).ready(function(){
//     $("#hide").click(function(){
//         $("p").hide();
// //   $("para").hide();
// });
// $("#show").click(function(){
//   $("p").show();
// });
// });

//-----------------(milisecond use )--------------------------------------------------------------------------------

// $(document).ready(function(){
//     $("#hide").click(function(){
//         $("p").hide(2000);
// //   $("para").hide();
// });
// $("#show").click(function(){
//   $("p").show(2000);
// });
// });

//--------------fadeIn()-----------------------------------------------------------------------------------------

// $(document).ready(function(){
// $("button").click(function(){
//   $("#div1").fadeIn();
//   $("#div2").fadeIn("slow");
//   $("#div3").fadeIn(3000);
// });
// });

//--------------slide show()--------------------------------------------------------------------------------------

//     $(document).ready(function(){
//   $("#flip").click(function(){
//     $("#panel").slideDown("slow");
//   });
// });

//-------------Animate()----------------------------------------------------------------------------------------
// $(document).ready(function(){
//   $("button").click(function(){
//     $("div").animate({left: '250px'});
//   });
// });

//--------------Stop()-----------------------------------------------------------------------------------------
$(document).ready(function(){
  $("#flip").click(function(){
    $("#panel").slideDown(5000);
  });
  $("#stop").click(function(){
    $("#panel").stop();
  });
});