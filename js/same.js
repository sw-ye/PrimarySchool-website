$(function(){
	$(".nav>li").hover(function(){
		$(this).find("a").css("color","#fff")
		$(this).find(".submenu").show();
	},function(){
		$(this).find("a").css("color","#333")
		$(this).find(".submenu").hide();
	})

           $(".nav>li:first-child").find("i").css("display","none")
           $(".nav>li:last-child").find("i").css("display","none")
})