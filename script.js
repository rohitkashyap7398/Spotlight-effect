addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty('--x', e.clientX + "px");
    document.documentElement.style.setProperty('--y', e.clientY + "px");
    console.log(e.clientX, e.clientY);
});

 