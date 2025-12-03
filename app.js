function load(){
    let loaderText = document.querySelector("#loaderText");
    let camera = document.querySelector("#camera");
    let loaderBg = document.querySelector(".loader")

    document.querySelector("body").style.cssText = `overflow: visible`;

    loaderText.style.cssText = `display: none; transition: 0.3s`;
    setTimeout(() => {
        camera.style.cssText = `transform: scale(10); transition: 0.3s; animation: none`;
    }, 200);
    setTimeout(() => {
        camera.style.cssText = `animation: click 0.4s ease-in-out;`;
        setTimeout(() => {
            loaderBg.style.cssText = `background-color: transparent;`;
        }, 250);
        setTimeout(() => {
            loaderBg.style.cssText = `background-color: #272727;`;
            camera.style.cssText = `display: none`;
        }, 300);
        setTimeout(() => {
            loaderBg.style.cssText = `background-color: transparent;`;
        }, 400);
    }, 600);
    setTimeout(() => {
        camera.style.cssText = `transform: scale(10)`;
    }, 1100);
    setTimeout(() => {
        camera.style.cssText = `transform: scale(0); transition: 0.3s`;
    }, 1400);
    
}
