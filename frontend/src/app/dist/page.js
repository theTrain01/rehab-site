"use strict";
exports.__esModule = true;
var Button_1 = require("@/components/ui/Button");
function Home() {
    return (React.createElement("main", { className: "min-h-screen bg-white" },
        React.createElement("div", { className: "max-w-4xl mx-auto pt-24 px-6 text-center" },
            React.createElement("h1", { className: "text-4xl md:text-5xl font-bold text-graphite mb-6" },
                "\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 ",
                React.createElement("span", { className: "text-brand-700" }, "\u0420\u0435\u0430\u0431\u0438\u043B\u0438\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u0446\u0435\u043D\u0442\u0440")),
            React.createElement("p", { className: "text-lg text-gray-600 mb-10 max-w-2xl mx-auto" }, "\u042D\u0442\u043E \u0442\u0435\u0441\u0442\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0434\u0438\u0437\u0430\u0439\u043D-\u0441\u0438\u0441\u0442\u0435\u043C\u044B. \u0428\u0440\u0438\u0444\u0442\u044B \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u044B, \u0444\u0438\u0440\u043C\u0435\u043D\u043D\u0430\u044F \u043F\u0430\u043B\u0438\u0442\u0440\u0430 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u0430."),
            React.createElement("div", { className: "flex flex-wrap justify-center gap-4" },
                React.createElement(Button_1.Button, { variant: "primary", size: "lg" }, "\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443"),
                React.createElement(Button_1.Button, { variant: "outline", size: "lg" }, "\u0423\u0437\u043D\u0430\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435")))));
}
exports["default"] = Home;
