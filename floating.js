(function () {
    "use strict";

    function init() {
        if (document.getElementById("hedon-floating-chat")) {
            return;
        }

        var style = document.createElement("style");

        style.id = "hedon-floating-chat-style";

        style.textContent = `
            #hedon-floating-chat {
                position: fixed !important;
                right: 8px !important;
                bottom: 75px !important;
                width: 65px !important;
                height: auto !important;
                z-index: 900 !important;
                display: block !important;
                cursor: pointer !important;
                background: transparent !important;
                padding: 0 !important;
                margin: 0 !important;
                border: none !important;
                text-decoration: none !important;
                -webkit-tap-highlight-color: transparent;
            }

            #hedon-floating-chat img {
                display: block !important;
                width: 100% !important;
                height: auto !important;
                object-fit: contain !important;
                pointer-events: none !important;
            }

            #hedon-floating-chat:active {
                transform: scale(0.95);
            }

            body.scroll--disabled #hedon-floating-chat,
            body:has(.app-drawer--open) #hedon-floating-chat {
                display: none !important;
                pointer-events: none !important;
            }

            @media (min-width: 768px) {
                #hedon-floating-chat {
                    width: 90px !important;
                    right: 15px !important;
                    bottom: 85px !important;
                }
            }
        `;

        document.head.appendChild(style);

        var button = document.createElement("a");

        button.id = "hedon-floating-chat";
        button.href = "https://app.chaport.ru/widget/show.html?appid=6b06b4ac27808ceea55609b5";
        button.target = "_blank";
        button.rel = "noopener noreferrer";
        button.title = "Live Chat 24 Jam";
        button.setAttribute("aria-label", "Live Chat");

        var img = document.createElement("img");

        img.src = "https://cdn.jsdelivr.net/gh/ceohedon99-byte/rtphedon99/maskoticon.gif";
        img.alt = "Live Chat 24 Jam";
        img.decoding = "async";
        img.draggable = false;

        button.appendChild(img);
        document.body.appendChild(button);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, {
            once: true
        });
    } else {
        init();
    }

})();
