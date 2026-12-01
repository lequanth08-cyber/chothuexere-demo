$(document).ready(function() {
 tab('.tab_content','.tab_nav');
 tab('.tab_content1','.tab_nav1');
 tab('.tab_content2','.tab_nav2');
 tab('.tab_content3','.tab_nav3');
});
function tab(element,tab) {
  $(element).hide();
  $(element+':first').show();
  $(tab+' li a:first').addClass('active');
  $(tab+' li a').click(function(){
   var  id_content = $(this).attr("href"); 
   $(element).fadeOut();
   $(id_content).fadeIn();
   $(tab+' li a').removeClass('active');
   $(this).addClass('active');
   return false;
 });
}

