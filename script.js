
const flipbook = new St.PageFlip(
    document.getElementById("book"),
    {
        width: 280,
        height: 380,

        size: "fixed",

        minWidth: 280,
        maxWidth: 280,

        minHeight: 380,
        maxHeight: 380,
   
        showCover: true,
        usePortrait: false,

        drawShadow: true,
        maxShadowOpacity: 0.4,

        flippingTime: 1000,

        startPage: 0,

        mobileScrollSupport: true
    }
);

flipbook.loadFromHTML(
    document.querySelectorAll(".page")
);