"use strict";
exports.__esModule = true;
exports.metadata = void 0;
var google_1 = require("next/font/google");
require("./globals.css");
var inter = google_1.Inter({
    subsets: ["latin", "cyrillic"],
    variable: "--font-inter"
});
exports.metadata = {
    title: "Реабилитационный центр",
    description: "Официальный сайт реабилитационного центра"
};
function RootLayout(_a) {
    var children = _a.children;
    return (React.createElement("html", { lang: "ru", className: inter.variable },
        React.createElement("body", { className: "font-sans" }, children)));
}
exports["default"] = RootLayout;
