
(function () {
    if (window.__hedonRtpV3) return;
    window.__hedonRtpV3 = true;

    var selector = [
    '.games-grid .game-item__wrapper',
    '.hot-slots-card__container .game-item__wrapper'
].join(', ');

    function isProviderPage() {
    return window.location.pathname === '/' ||
        /^\/slot\/provider(\/|$)/.test(
            window.location.pathname
        ) ||
        /^\/slot\/category\/hot\/?$/.test(
            window.location.pathname
        );
}

    function injectStyle() {
        if (document.getElementById('hedon-rtp-style')) return;

        var style = document.createElement('style');
        style.id = 'hedon-rtp-style';

        style.textContent = `
            .games-grid .hedon-rtp-active,
.hot-slots-card__container .hedon-rtp-active {
                position: relative !important;
                height: auto !important;
                overflow: visible !important;
                padding-bottom: 38px !important;
                box-sizing: border-box !important;
            }
.hot-slots-card__container {
    grid-auto-rows: auto !important;
    height: auto !important;
}

.hot-slots-card__container .hedon-rtp-active {
    height: auto !important;
    min-height: 0 !important;
    overflow: visible !important;
    padding-bottom: 38px !important;
}
            .hedon-rtp-active.game--new:after,
.hedon-rtp-active.game--exclusive:after,
.hedon-rtp-active[data-flag="New"]:after,
.hedon-rtp-active[data-flag="Eksklusif"]:after {
    bottom: 34px !important;
    z-index: 6 !important;
}

            .hedon-rtp-wrapper {
                position: absolute !important;
                bottom: 2px !important;
                left: 3px !important;
                right: 3px !important;
                height: 28px !important;
                padding: 2px !important;
                background: #071131 !important;
                border-radius: 4px !important;
                box-sizing: border-box !important;
                z-index: 4 !important;
                font-family: Arial, sans-serif !important;
            }

            .hedon-rtp-label {
                display: block !important;
                color: #ffffff !important;
                font-size: 7px !important;
                font-weight: 700 !important;
                text-align: center !important;
                line-height: 10px !important;
                white-space: nowrap !important;
            }

            .hedon-rtp-track {
                position: relative !important;
                width: 100% !important;
                height: 14px !important;
                background: #26334d !important;
                border-radius: 3px !important;
                overflow: hidden !important;
            }

            .hedon-rtp-fill {
                position: absolute !important;
                top: 0 !important;
                left: 0 !important;
                height: 100% !important;
                border-radius: 3px !important;
                transition: width 0.8s ease,
                            background 0.8s ease;
            }

            .hedon-rtp-value {
                position: absolute !important;
                inset: 0 !important;
                color: #ffffff !important;
                font-size: 10px !important;
                font-weight: 800 !important;
                text-align: center !important;
                line-height: 14px !important;
                text-shadow: 0 1px 2px #000 !important;
                z-index: 2 !important;
            }
        `;

        document.head.appendChild(style);
    }

    function randomRtp() {
        return (Math.floor(Math.random() * 193) + 746) / 10;
    }

    function getColor(value) {
        if (value < 77) {
            return 'linear-gradient(90deg,#991b1b,#ef4444)';
        }

        if (value < 80) {
            return 'linear-gradient(90deg,#c2410c,#f59e0b)';
        }

        return 'linear-gradient(90deg,#15803d,#22c55e)';
    }

    function updateBar(bar) {
        var value = randomRtp();

        bar.querySelector('.hedon-rtp-fill').style.width =
            value + '%';

        bar.querySelector('.hedon-rtp-fill').style.background =
            getColor(value);

        bar.querySelector('.hedon-rtp-value').textContent =
            value.toFixed(1).replace('.', ',') + '%';
    }

    function initialize() {
        if (!isProviderPage()) {
            document.querySelectorAll('.hedon-rtp-wrapper')
                .forEach(function (bar) {
                    bar.remove();
                });

            document.querySelectorAll('.hedon-rtp-active')
                .forEach(function (card) {
                    card.classList.remove('hedon-rtp-active');
                });

            return;
        }

        document.querySelectorAll(selector)
            .forEach(function (card) {

                if (card.querySelector('.hedon-rtp-wrapper')) {
                    return;
                }

                var bar = document.createElement('div');

                bar.className = 'hedon-rtp-wrapper';

                bar.title =
                    'RTP LIVE ACTUAL HEDON99';

                bar.innerHTML =
                    '<span class="hedon-rtp-label">RTP LIVE</span>' +
                    '<div class="hedon-rtp-track">' +
                        '<div class="hedon-rtp-fill"></div>' +
                        '<span class="hedon-rtp-value"></span>' +
                    '</div>';

                card.classList.add('hedon-rtp-active');
                card.appendChild(bar);

                updateBar(bar);
            });
    }

    function refreshRtp() {
        if (!isProviderPage()) return;

        document.querySelectorAll('.hedon-rtp-wrapper')
            .forEach(updateBar);
    }

    function start() {
        injectStyle();
        initialize();

        setInterval(initialize, 1000);
        setInterval(refreshRtp, 120000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
