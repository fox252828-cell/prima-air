// 首页视频轮播
let videos = document.querySelectorAll(".banner video");
let i = 0;

setInterval(()=>{
    videos[i].classList.remove("active");
    i = (i+1)%videos.length;
    videos[i].classList.add("active");
},5000);


// 新闻图片轮播
let newsImgs = document.querySelectorAll(".news-images img");
let n = 0;

setInterval(()=>{
    newsImgs[n].classList.remove("active");
    n = (n+1)%newsImgs.length;
    newsImgs[n].classList.add("active");
},3000);


// 导航变色
window.addEventListener("scroll",()=>{
    let nav=document.getElementById("nav");
    if(window.scrollY>50){
        nav.classList.add("scrolled");
    }else{
        nav.classList.remove("scrolled");
    }
});