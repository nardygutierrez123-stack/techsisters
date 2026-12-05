
const banner = document.getElementById("cookie-banner");
const options = document.getElementById("cookie-options");
const analytics = document.getElementById("analytics-cookies");

function saveCookies(allowAnalytics) {

    localStorage.setItem(
        "techsisters-cookie-consent",
        allowAnalytics ? "all" : "necessary"
    );

    banner.hidden = true;
}

const savedConsent = localStorage.getItem(
    "techsisters-cookie-consent"
);

if (savedConsent === null) {
    banner.hidden = false;
}

document.getElementById("cookie-accept")
    .addEventListener("click", function () {
        saveCookies(true);
    });

document.getElementById("cookie-reject")
    .addEventListener("click", function () {
        saveCookies(false);
    });

document.getElementById("cookie-settings")
    .addEventListener("click", function () {
        options.hidden = !options.hidden;
        analytics.checked =
            localStorage.getItem("techsisters-cookie-consent")
            === "all";
    });

document.getElementById("cookie-save")
    .addEventListener("click", function () {
        saveCookies(analytics.checked);
    });

document.getElementById("cookie-change")
    .addEventListener("click", function () {
        banner.hidden = false;
        options.hidden = false;

        analytics.checked =
            localStorage.getItem("techsisters-cookie-consent")
            === "all";

        document.getElementById("cookie-settings").focus();
    });
