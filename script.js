const containerSlider = document.querySelector(".container-slider")
const sliderLeft = document.querySelector(".slide-left")
const sliderRight = document.querySelector(".slide-right")
const arrowDown = document.querySelector(".arrow-down")
const arrowUP = document.querySelector(".arrow-up")
const slidesLength = sliderRight.querySelectorAll("div").length

let numberActiveSlide = 0

sliderLeft.style.top = `-${(slidesLength-1)*100}vh`

arrowUP.addEventListener("click",function(){
    changeSlide("up")
})

arrowDown.addEventListener("click",function(){
    changeSlide("down")
})
function changeSlide(direction){
    const sliderHeight = containerSlider.clientHeight
    if(direction==="up") {
        numberActiveSlide++
        if (numberActiveSlide>slidesLength-1){
            numberActiveSlide=0
        }
    } else {
        numberActiveSlide--
        if (numberActiveSlide<0){
            numberActiveSlide=slidesLength-1
        }
    }
    sliderRight.style.transform = `translateY(-${numberActiveSlide * sliderHeight}px)`
    sliderLeft.style.transform = `translateY(${numberActiveSlide * sliderHeight}px)`
}
