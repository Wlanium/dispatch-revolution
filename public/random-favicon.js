(function () {
  const favicons = [
    "/favicons/fav1.svg",
    "/favicons/fav2.svg",
    "/favicons/fav3.svg",
    "/favicons/fav4.svg",
    "/favicons/fav5.svg",
  ];
  const pick = favicons[Math.floor(Math.random() * favicons.length)];
  const link = document.createElement("link");
  link.rel = "icon";
  link.href = pick;
  document.head.appendChild(link);
})();
