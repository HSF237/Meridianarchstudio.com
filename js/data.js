/* Everything you may want to change later lives in this file. */
window.MERIDIAN = {
  whatsapp: "919895876084",          // country code + number, no spaces
  phone: "+919895876084",
  phoneText: "+91 98958 76084",
  email: "meridianbuilderspayyannur@gmail.com",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Meridian+Builders+%26+Architectural+Designers%2C+Payyannur%2C+Kerala",

  /* "Ongoing / Completed projects" slider. photo = file name in img/photos (without .webp) */
  projects: [
    { photo: "living-02",   name: "Living room",      place: "Mafaz" },
    { photo: "entrance-01", name: "Entrance hall",    place: "Mafaz" },
    { photo: "lounge-01",   name: "Sunken lounge",    place: "Mafaz" },
    { photo: "dining-01",   name: "Dining",           place: "Mafaz" },
    { photo: "stairs-01",   name: "Curved staircase", place: "Mafaz" },
    { photo: "hall-01",     name: "Upper hall",       place: "Mafaz" },
    { photo: "other-kitchen", name: "Kitchen and dining", place: "" },
    { photo: "family-01",   name: "Upper living",     place: "Mafaz" },
    { photo: "bedrooms-01", name: "Bedroom",          place: "Mafaz" }
  ],

  /* "Villa Projects" slider */
  villas: [
    { photo: "outside-01", name: "Mafaz" },
    { photo: "outside-04", name: "Mafaz, entrance" },
    { photo: "outside-02", name: "Mafaz, balcony side" },
    { photo: "outside-05", name: "Mafaz, car porch" },
    { photo: "outside-08", name: "Mafaz, gate" }
  ],

  /* Rooms of the Mafaz gallery: [file, width, height] */
  rooms: [
    {"id": "outside", "name": "Outside", "photos": [["outside-01", 994, 663], ["outside-02", 994, 663], ["outside-03", 994, 663], ["outside-04", 994, 663], ["outside-05", 994, 663], ["outside-06", 994, 663], ["outside-07", 635, 600], ["outside-08", 994, 663], ["outside-09", 994, 663], ["outside-10", 994, 663]]},
    {"id": "entrance", "name": "Entrance hall", "photos": [["entrance-01", 994, 663], ["entrance-02", 994, 663], ["entrance-03", 994, 663], ["entrance-04", 994, 663], ["entrance-05", 994, 663], ["entrance-06", 994, 663], ["entrance-07", 994, 663]]},
    {"id": "living", "name": "Living room", "photos": [["living-01", 994, 663], ["living-02", 994, 663], ["living-03", 663, 994], ["living-04", 994, 663], ["living-05", 994, 663], ["living-06", 994, 663], ["living-07", 994, 663]]},
    {"id": "lounge", "name": "Sunken lounge", "photos": [["lounge-01", 994, 663], ["lounge-02", 663, 994], ["lounge-03", 994, 663], ["lounge-04", 994, 663], ["lounge-05", 994, 663], ["lounge-06", 994, 663], ["lounge-07", 994, 663], ["lounge-08", 994, 663], ["lounge-09", 994, 663], ["lounge-10", 994, 663]]},
    {"id": "dining", "name": "Dining", "photos": [["dining-01", 994, 663], ["dining-02", 994, 663], ["dining-03", 994, 663], ["dining-04", 994, 663], ["dining-05", 994, 663], ["dining-06", 663, 994]]},
    {"id": "kitchen", "name": "Kitchen", "photos": [["kitchen-01", 994, 663], ["kitchen-02", 994, 663], ["kitchen-03", 994, 663], ["kitchen-04", 994, 663], ["kitchen-05", 994, 663], ["kitchen-06", 994, 663], ["kitchen-07", 994, 663]]},
    {"id": "stairs", "name": "Staircase", "photos": [["stairs-01", 994, 663], ["stairs-02", 663, 994], ["stairs-03", 994, 663], ["stairs-04", 994, 663]]},
    {"id": "hall", "name": "Upper hall", "photos": [["hall-01", 994, 663], ["hall-02", 994, 663], ["hall-03", 994, 663], ["hall-04", 994, 663], ["hall-05", 994, 663], ["hall-06", 994, 663], ["hall-07", 994, 663], ["hall-08", 994, 663], ["hall-09", 994, 663]]},
    {"id": "family", "name": "Upper living", "photos": [["family-01", 994, 663], ["family-02", 994, 663], ["family-03", 994, 663], ["family-04", 994, 663], ["family-05", 663, 994]]},
    {"id": "bedrooms", "name": "Bedrooms", "photos": [["bedrooms-01", 994, 663], ["bedrooms-02", 994, 663], ["bedrooms-03", 994, 663], ["bedrooms-04", 994, 663], ["bedrooms-05", 994, 663], ["bedrooms-06", 994, 663], ["bedrooms-07", 994, 663], ["bedrooms-08", 994, 663], ["bedrooms-09", 994, 663], ["bedrooms-10", 994, 663], ["bedrooms-11", 994, 663], ["bedrooms-12", 994, 663], ["bedrooms-13", 994, 663], ["bedrooms-14", 994, 663], ["bedrooms-15", 994, 663], ["bedrooms-16", 994, 663], ["bedrooms-17", 994, 663], ["bedrooms-18", 994, 663], ["bedrooms-19", 994, 663], ["bedrooms-20", 994, 663]]},
    {"id": "bath", "name": "Dressing and bath", "photos": [["bath-01", 994, 663], ["bath-02", 994, 663], ["bath-03", 994, 663], ["bath-04", 994, 663], ["bath-05", 663, 994], ["bath-06", 994, 663], ["bath-07", 994, 663]]},
    {"id": "terrace", "name": "Terrace", "photos": [["terrace-01", 994, 663], ["terrace-02", 994, 663], ["terrace-03", 994, 663]]}],

  /* Plots for Sale, traced from the site plan. status: "available" or "sold" */
  plots: [
    {"cents": 6.5, "status": "available", "shape": [[875, 578], [1006, 591], [995, 692], [995, 747], [851, 747], [853, 685]]},
    {"cents": 6.5, "status": "available", "shape": [[883, 747], [995, 747], [996, 946], [881, 946]]},
    {"cents": 6.5, "status": "available", "shape": [[881, 946], [996, 946], [1001, 1139], [881, 1139]]},
    {"cents": 6.5, "status": "available", "shape": [[864, 1139], [1001, 1139], [1006, 1255], [1013, 1277], [834, 1277], [847, 1156]]},
    {"cents": 6.5, "status": "available", "shape": [[834, 1277], [1013, 1277], [1033, 1331], [1033, 1391], [842, 1391], [824, 1374]]},
    {"cents": 6.21, "status": "available", "shape": [[907, 1391], [1034, 1391], [1035, 1561], [907, 1561]]},
    {"cents": 6.5, "status": "available", "shape": [[874, 1562], [1035, 1561], [1037, 1702], [870, 1696]]},
    {"cents": 6.5, "status": "available", "shape": [[709, 665], [853, 685], [848, 835], [709, 835]]},
    {"cents": 6.5, "status": "available", "shape": [[709, 835], [848, 835], [848, 1000], [834, 1016], [727, 1018], [745, 951], [710, 942]]},
    {"cents": 6.5, "status": "available", "shape": [[630, 1065], [727, 1056], [806, 1064], [821, 1080], [808, 1198], [617, 1179]]},
    {"cents": 6.5, "status": "available", "shape": [[617, 1179], [808, 1198], [796, 1312], [606, 1292]]},
    {"cents": 6.5, "status": "available", "shape": [[606, 1292], [796, 1312], [786, 1422], [594, 1406]]}],
  plotRoad: [[566, 637], [589, 1002], [521, 1658], [567, 1665], [634, 1002], [613, 646]]
};
