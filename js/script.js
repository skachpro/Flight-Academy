let acceptFullBox = document.getElementById("full-screen-question"),
    acceptFullScreenBtns = document.querySelectorAll(".full-screen-btn"),
    heroWords = document.querySelectorAll(".hero-word"),
    header = document.querySelector("header"),
    main = document.querySelector("main"),
    footer = document.querySelector("footer"),
    introCutScene = document.querySelector("#starting-screen"),
    hero = document.querySelector(".flying-section"),
    heroLayout = document.querySelector("#starting-screen-bg"),
    clouds = document.querySelectorAll(".cloud"),
    cloud1 = document.getElementById("cloud1"),
    cloud2 = document.getElementById("cloud2"),
    cloud3 = document.getElementById("cloud3"),
    cloud4 = document.getElementById("cloud4"),
    progress = document.querySelector("#progress-bar span"),
    getStartedBtn = document.getElementById("get-started-btn"),
    body = document.querySelector("body"),
    planesBox = document.querySelector("#logo-cutscene"),
    planeSwitchBtns = document.querySelectorAll(".plane-switch"),
    k = 0.5, res, anim = false

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms)) //custom delay timer

for (let btn of acceptFullScreenBtns) { //full screen btns script
    btn.onclick = () => {
        if (btn.textContent === 'accept') {
            document.documentElement.requestFullscreen()
        }
        console.log(1)
        acceptFullBox.classList.remove("visible")
        sleep(2000).then(() => {
            acceptFullBox.style.display = "none"
            acceptFullBox.remove()
        })
    }
}

const scrollLayout = (event) => { //function for clouds movement
    let layoutRect = heroLayout.getBoundingClientRect(),
        progressBarHeight = Number(getComputedStyle(progress.parentElement).height.slice(0, -2)),
        heroHeight = Number(getComputedStyle(hero).height.slice(0, -2))
    progress.style.transform = `scaleY(${-layoutRect.y * progressBarHeight / layoutRect.height * 2}) translateY(50%)`
    // console.log(`transform: translate(calc(-50% + ${-layoutRect.y}px), calc(-50% + ${-layoutRect.y}px)); filter: blur(${1}px);`)
    cloud1.style = `transform: translate(calc(-50% + ${-layoutRect.y * 0.1}px), calc(-50% + ${-layoutRect.y * 0.2}px)); filter: blur(calc(3px + ${-layoutRect.y * 0.0005}px));`
    cloud2.style = `transform: translate(calc(-50% + ${layoutRect.y * 0.2}px), calc(-50% + ${layoutRect.y * 0.2}px)); filter: blur(calc(3px + ${-layoutRect.y * 0.0005}px));`
    cloud3.style = `transform: translate(calc(-50% + ${-layoutRect.y * 0.1}px), calc(-50% + ${layoutRect.y * 0.1}px)); filter: blur(calc(5px + ${-layoutRect.y * 0.0005}px));`
    cloud4.style = `transform: translate(calc(-50% + ${layoutRect.y * 0.3}px), calc(-50% + ${-layoutRect.y * 0.1}px)); filter: blur(calc(10px + ${-layoutRect.y * 0.0005}px));`
    let heroProg = parseInt(-layoutRect.y * (heroHeight / layoutRect.height)),
        heroScale = -layoutRect.y * heroHeight / layoutRect.height / heroHeight
    heroScale = heroScale >= 0.3 ? heroScale : 0.3
    // console.log(heroProg / heroHeight)
    hero.style = `transform: translate(-50%, -50%) scale(calc(${heroScale} * 2)); opacity: ${heroProg / heroHeight * 2 >= 0 ? heroProg / heroHeight * 2 : 0};`
    if ((-layoutRect.y * progressBarHeight / layoutRect.height) / progressBarHeight * 2 === 1) {
        window.removeEventListener('scroll', scrollLayout)
        hero.style.zIndex = 2
        getStartedBtn.disabled = false
    }
}

window.addEventListener('scroll', scrollLayout)

let checkedSwitchBtn

// console.log(123, getStartedBtn)
function togglePlaneDomElem(prevoiousPlaneImg, animType, planeSwitchBtn = "", order) { //toggling planes by different ways
    prevoiousPlaneImg.remove()
    let newPlaneImg = prevoiousPlaneImg.cloneNode()
    if (animType === "scroll") {
        newPlaneImg.className = "plane-scene-img plane-scroll-hiden"
        let planeOrder = order
        newPlaneImg.src = `./img/plane${planeOrder}.png`
        newPlaneImg.id = `plane${planeOrder}-img`
        planesBox.children[0].insertAdjacentElement("afterEnd", newPlaneImg)
        sleep(10).then(() => {
            newPlaneImg.classList.remove("plane-scroll-hiden")
        })
    } else if (animType === "button switch" || animType === "auto slide") {
        newPlaneImg.className = "plane-scene-img plane-hiden-scene"
        let planeOrder = planeSwitchBtn.dataset.order
        newPlaneImg.src = `./img/plane${planeOrder}.png`
        newPlaneImg.id = `plane${planeOrder}-img`
        planesBox.children[0].insertAdjacentElement("afterEnd", newPlaneImg)
        sleep(10).then(() => {
            newPlaneImg.classList.remove("plane-hiden-scene")
        })
    }
}

getStartedBtn.onclick = function () { //btn for enter the logo cutscene
    clouds.forEach((cloud) => {
        cloud.classList.add("hide-to-top")
    })
    sleep(100).then(() => {
        hero.style.opacity = 0
        hero.style.transition = ".3s"
        progress.parentElement.style.opacity = 0
        progress.style.transition = ".3s"
    })
    sleep(2000).then(() => {
        heroLayout.style.height = "100vh"
        introCutScene.style.display = "none !important"
        heroLayout.parentElement.style.display = "none"
        sleep(10).then(() => {
            planesBox.style.display = "flex"
            sleep(10).then(() => {
                planesBox.classList.remove("hidden-bottom")
                sleep(500).then(() => {
                    planesBox.querySelector("img").classList.remove("plane-hiden-scene")
                })

                let lastX = -1, lastY = -1, delay = 1000, range = 30, directionX = 1, directionY = 1
                document.querySelector(".parallax-layer").addEventListener("mousemove", (event) => {
                    // console.log(1)
                    let plane = event.target.parentElement.querySelector(".plane-scene-img")
                    document.querySelector(".parallax-layer").style.display = "none"
                    // console.log(lastX, lastY)
                    if (lastX !== -1 && lastY !== -1) {
                        directionX = -(event.clientX - lastX > 0 ? 1 : -1)
                        directionY = -(event.clientY - lastY > 0 ? 1 : -1)
                    }
                    plane.style = `transform: rotate(30deg) translateY(${range * directionY}px); transition: ${2.5}s;`
                    sleep(20).then(() => {
                        console.log(2)
                        document.querySelector(".parallax-layer").style.display = "block"
                        lastX = event.clientX
                        lastY = event.clientY
                    })
                })
                function planeScroll(event) {
                    checkedSwitchBtn = document.querySelector(".plane-switch--checked")
                    let nextBtn
                    checkedSwitchBtn.classList.remove("plane-switch--checked")
                    if (event.deltaY > 0) {
                        nextBtn = planeSwitchBtns[Number(checkedSwitchBtn.dataset.order) % (planeSwitchBtns.length)]
                    } else if (event.deltaY < 0) {
                        console.log((Number(checkedSwitchBtn.dataset.order) - (checkedSwitchBtn.dataset.order === "1" ? 2 : 1)) % (planeSwitchBtns.length), Number(checkedSwitchBtn.dataset.order), (Number(checkedSwitchBtn.dataset.order) - (checkedSwitchBtn.dataset.order === "1" ? 2 : 1)))
                        if (checkedSwitchBtn.dataset.order === "1") {
                            nextBtn = planeSwitchBtns[planeSwitchBtns.length - 1]
                        } else {
                            nextBtn = planeSwitchBtns[(Number(checkedSwitchBtn.dataset.order) - 2) % planeSwitchBtns.length]
                        }
                    }
                    nextBtn.classList.add("plane-switch--checked")
                    togglePlaneDomElem(document.querySelector(".plane-scene-img"), "scroll", "", nextBtn.dataset.order)
                }
                window.addEventListener("wheel", planeScroll.bind(WheelEvent), true)
                let pointer = document.getElementById("pointer")
                sleep(4000).then(() => {
                    if (document.querySelector(".plane-switch--checked").dataset.order === "1") {
                        pointer.classList.add("visible")
                        pointer.onmouseenter = () => {
                            pointer.classList.remove("visible")
                            sleep(500).then(() =>{
                                document.getElementById("pointer").remove()
                            })
                        }
                    }
                })

                 let hoverLayer = document.querySelector("#planebtn-hover"),
                    btnNextScreen = document.querySelector("#btnPlane-header")
                hoverLayer.onmouseenter = () => {
                    btnNextScreen.classList.remove("hidenPlaneBtn")
                }
                hoverLayer.onmouseleave = (event) => {
                    console.log(event)
                    console.log(1)
                    if (event.toElement.id !== "plane-next-btn") {
                        btnNextScreen.classList.add("hidenPlaneBtn")
                    } 
                }
                btnNextScreen.onmouseleave = () => {
                    btnNextScreen.classList.add("hidenPlaneBtn")
                }
                
            })
        })
    })
}


for (let planeSwitchBtn of planeSwitchBtns) { //switcher of plane images
    planeSwitchBtn.onclick = function () {
        if (!planeSwitchBtn.classList.contains("plane-switch--checked")) {
            let prevoiousPlaneImg = planesBox.querySelector("img")
            prevoiousPlaneImg.classList.add("plane-hide-scene")
            sleep(950).then(() => {
                togglePlaneDomElem(prevoiousPlaneImg, "button switch", planeSwitchBtn)
            })
            planeSwitchBtn.parentElement.querySelector(".plane-switch--checked").classList.remove("plane-switch--checked")
            planeSwitchBtn.classList.add("plane-switch--checked")

        } else {
            return "className already contains"
        }
    }
}

let nexScreenAfterPlanesBtn = document.querySelector("#plane-next-btn") //enter main page btn
nexScreenAfterPlanesBtn.onclick = function () {
    // console.log(1)
    let plane = document.querySelector(".plane-scene-img")
    plane.classList.add("endingPlane")
    sleep(2600).then(() => {
        planesBox.style.transform = "translateY(-100%)"
        nexScreenAfterPlanesBtn.querySelector("#btn-arrow").style.transform = `translate(60px, 45px) rotate(180deg)`
        sleep(3000).then (() => {
            introCutScene.style.display = "none"
            planesBox.style.display = "none"
            header.style.display = "flex"
            sleep(100).then(() => {
                header.classList.remove("hiden")
                main.classList.remove("dn")
                footer.classList.remove("dn")
                document.exitFullscreen()
            })
        })
    })
}

let planesCircle = document.querySelector(".planes-circle") //input custom count of planes into the infinite function
for (let y = 1; y <= 15; y++) {
    let li = document.createElement("li")
    li.dataset.i = y
    planesCircle.append(li)
}

let planesIcons = planesCircle.querySelectorAll("*")
planesIcons.forEach((icon) => {
    icon.style = `transform: translate(-50%, -50%) rotate(calc(360deg / ${planesIcons.length} * ${icon.dataset.i})) translateX(var(--radius)) rotate(90deg);`
})


let logosSliderBox = document.querySelector(".logos-slider"),
    logosList = ["aa.png", "airbus.webp", "boeing.webp", "qatar.webp", "saab.webp", "singapore.webp"] //content for infinite logos slider
logosList.forEach((name) => {
    let span = document.createElement("span")
    span.className = "logos-slider-image"
    span.style.mask = `url('./img/${name}') no-repeat center / contain`
    logosSliderBox.append(span)
})

logosSliderBox.dataset.num = 1

let zeroSlide = logosSliderBox.cloneNode(true)
zeroSlide.dataset.num = 0
logosSliderBox.parentElement.insertAdjacentElement("afterbegin", zeroSlide)

let accordionBtns = document.querySelectorAll(".accordeon-heading")
accordionBtns.forEach((btn) => {
    btn.onclick = function () {
        console.log(btn.parentElement, btn.parentElement.querySelector(".accordeon-caption"))
        let openedAccord = document.querySelector(".accordeon-caption:not(.dn)")
        console.log(openedAccord)
        if (openedAccord !== null && openedAccord !== btn.parentElement.querySelector(".accordeon-caption")) {
            openedAccord.classList.add("dn")
        }
        btn.parentElement.querySelector(".accordeon-caption").classList.toggle("dn")
    }
})

let propInfoWindow = document.querySelectorAll(".prop-info")
propInfoWindow.forEach(info => {
    let scrollElement = info.querySelector(".prop-info-text")
    let layer = scrollElement.querySelector(".prop-info-text-layer")
    scrollElement.addEventListener("scroll", (event) => {
        console.log(scrollElement.scrollTop)
        if (scrollElement.scrollTop === 0) {
            if (layer.classList.contains("hiden")) {
                layer.classList.remove("hiden")
            }
        } else {
            if (!layer.classList.contains("hiden")) {
                layer.classList.add("hiden")
            } 
        }
    })
})


//form validation
let form = document.querySelector("#journey_form")

function validation (form) {
    let result = true

    let inputs = form.querySelectorAll(".form-input")
    inputs.forEach(input => {
        if (input.value === "" && input !== form.querySelector("textarea")) {
            result = false
            input.classList.add("error")
        } else {
            if (input.classList.contains("error")) {
                input.classList.remove("error")
            }
        }
    })

    return result
}

form.addEventListener("submit", function (event) {
    event.preventDefault()
    
    if (!validation(form)) {
        alert("Form not valid")
    } else {
        form.submit()
    }
})