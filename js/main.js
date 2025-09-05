/// <reference types="../@types/jquery" />

let scrollTop = $('#about').offset().top;

$(window).on('scroll' , function(){
    let scrollWindow = $(window).scrollTop();
    if (scrollWindow > scrollTop - 70){
        $('.navbar').css({backgroundColor: 'rgba(0,0,0,0.5)'})
    } else {
        $('.navbar').css({backgroundColor: "transparent"})
    }
})


$('a[href^="#"]').on('click' , function(e){

    let nameAttr = e.target.getAttribute('href');
    
    let scrollTop = $(nameAttr).offset().top;
    $('body').animate({scrollTop: scrollTop} , 3000)
})


$(function(){
    $('.loader').fadeOut(500 , function(){
        $('.lodaing').slideUp(500 , function(){
            $("body").css('overflow' , 'auto');
            $(".lodaing").remove();
            $("body").animate({scrollTop:0},500)
        })
    })
})


const boxColors = $('.box-color');
boxColors.eq(0).css('backgroundColor' , 'red');
boxColors.eq(1).css('backgroundColor' , 'green');
boxColors.eq(2).css('backgroundColor' , '#e86430 ');
boxColors.eq(3).css('backgroundColor' , '#09c');
boxColors.eq(4).css('backgroundColor' , '#0d14dc');


$('#icon').on('click' , function(){
    $('.side-box').animate({width:'toggle', paddingInline : 'toggle'} ,2000)
})

boxColors.on('click', function(e){
    let currentColor = $(e.target).css("backgroundColor");
    $('h2 , p ,a').css('cssText' , `
        color: ${currentColor} !important;
        `)
    
})