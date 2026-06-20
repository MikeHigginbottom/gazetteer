import { Map, LayerGroup, Icon, Marker, Popup, TileLayer } from 'leaflet';
import { GPX } from 'leaflet-gpx';

var default_region = "Global";
var data_folder = "../data/"
var regions_csv_file = data_folder + "regions.csv"
var pois_csv_file = data_folder + "pois.csv";
var routes_csv_file = data_folder + "routes.csv";
var summits_csv_file = data_folder + "summits.csv";
var photos_csv_file = data_folder + "photos.csv";

var map = new L.Map('map');

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// new TileLayer('https://api.thunderforest.com/outdoors/{z}/{x}/{y}.png?apikey=2d5765c0c9814656b93ca6b9d11a86f3', {
//   maxZoom: 19,
//   attribution: 'Maps © <a href="https://www.thunderforest.com">Thunderforest</a>, Data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
// }).addTo(map);


map.on('click', function(e) {
  var popup = new Popup()
    .setLatLng(e.latlng)
    .setContent(String(e.latlng))
    .openOn(map);
});


var cameraIcon = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/camera.svg',
  className: "blue",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 24], // point of the icon which will correspond to marker's location
  popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
});

var redPin = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/map-marker.svg',
  className: "red",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var greenPin = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/map-marker.svg',
  className: "green",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var bluePin = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/map-marker.svg',
  className: "blue",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var redCircleDot = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/circle-dot.svg',
  className: "red",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var greenCircleDot = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/circle-dot.svg',
  className: "green",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var redMountain = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/mountain.svg',
  className: "red",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var greenMountain = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/mountain.svg',
  className: "green",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [10, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var redFlag = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/flag.svg',
  className: "red",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [5, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var redFlagCheckered = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/flag-checkered.svg',
  className: "red",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [5, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var greenFlag = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/flag.svg',
  className: "green",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [5, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var greenFlagCheckered = new Icon({
  iconUrl: 'icons/fa-svgs-full/solid/flag-checkered.svg',
  className: "green",
  iconSize:     [20, 48], // size of the icon
  iconAnchor:   [5, 30], // point of the icon which will correspond to marker's location
  popupAnchor:  [0, -100] // point from which the popup should open relative to the iconAnchor
});

var listOfRegions = [];
let listOfPOIs = [];
var listOfRoutes = [];
var listOfSummits = [];
var listOfPhotos = [];

var layers;

const filterData = function() {
  let selectedRegion = document.getElementById('region-selection').value;
  let filteredPOIs = [];
  let filteredSummits = [];
  let filteredPhotos = [];
  let visitedFilterValue = document.getElementById('visited-filter').checked;
  let unvisitedFilterValue = document.getElementById('unvisited-filter').checked;
  let showRegions = document.getElementById('show-regions').checked;
  let showPOIs = document.getElementById('show-pois').checked;
  let showRoutes = document.getElementById('show-routes').checked;
  let showPhotos = document.getElementById('show-photos').checked;
  for (const poi of listOfPOIs) {
    if (poi.region == selectedRegion) {
      if (poi.visited === 'true' && visitedFilterValue)
        filteredPOIs.push(poi);
      if (poi.visited === 'false' && unvisitedFilterValue)
        filteredPOIs.push(poi);
    }
  }
  for (const summit of listOfSummits) {
    if (summit.region == selectedRegion) {
      if (summit.visited === 'true' && visitedFilterValue)
        filteredSummits.push(summit);
      if (summit.visited === 'false' && unvisitedFilterValue)
        filteredSummits.push(summit);
    }
  }
  for (const photo of listOfPhotos) {
    if (photo.region == selectedRegion) {
      filteredPhotos.push(photo);
    }
  }

  layers.clearLayers();

  var options = {
    async: true,
    markers: {
      startIcon: null,
      endIcon: null,
    },
    polyline_options: { color: "blue" },
    gpx_options: {
      joinTrackSegments: false
    },
  };
  for(var region of listOfRegions) {
    if (region.parentRegion == selectedRegion && region.latlng && region.latlng.length) {
      var marker = new Marker(region.latlng.split(","), {icon:bluePin}).on('click', onRegionMarkerClick);
      marker.bindTooltip(region.name);
      layers.addLayer(marker);
    }
    if (selectedRegion == region.name) {
      if (region.boundaryGPX != "") {
        new GPX(data_folder + "regions/" + region.boundaryGPX, options).on('loaded', function(e) { map.fitBounds(e.target.getBounds()); });
        if (showRegions) {
          layers.addLayer(new GPX(data_folder + "regions/" + region.boundaryGPX, options));
        }
      }
      map.setView(region.latlng.split(","), region.zoomLevel);
    }
  }

  if (showPOIs) {
    for(var poi of filteredPOIs) {
      let icon = greenPin;
      if (poi.visited === 'false') icon = redPin;
      var marker_poi = new Marker(poi.latlng.split(","), {icon:icon});
      marker_poi.bindTooltip(poi.topic);
      marker_poi.bindPopup(poi.desc);
      layers.addLayer(marker_poi);
    }
  }

  if (showPOIs) {
    for(var summit of filteredSummits) {
      let icon = greenMountain;
      if (summit.visited === 'false') icon = redMountain;
      var marker_summit = new Marker(summit.latlng.split(","), {icon:icon});
      marker_summit.bindTooltip(summit.topic);
      marker_summit.bindPopup(summit.desc);
      layers.addLayer(marker_summit);
    }
  }

  if (showPhotos) {
    for(var photo of filteredPhotos) {
      let icon = cameraIcon;
      var marker_photo = new Marker(photo.latlng.split(","), {icon:icon});
      marker_photo.bindTooltip(photo.topic);
      marker_photo.bindPopup("<p>" + photo.desc + "</p><img src='" + data_folder + "photos/" + photo.filename + "'></img>", { maxWidth: "auto" });
      layers.addLayer(marker_photo);
    }
  }

  if (showRoutes) {
    for(var route of listOfRoutes) {
      if (route.region == selectedRegion) {
        var options;
        if (route.visited === 'true') {
          options = {
            async: true,
            markers: {
              startIcon: greenFlag,
              endIcon: greenFlagCheckered,
              wptIcons: { '': greenCircleDot },
            },
            polyline_options: { color: "green"},
          };
        }
        else {
          options = {
            async: true,
            markers: {
              startIcon: redFlag,
              endIcon: redFlagCheckered,
              wptIcons: { '': redCircleDot },
            },
            polyline_options: { color: "red"},
          };
        }

        var route_layer = new GPX("../data/routes/" + route.trackGPX, options);
        route_layer.bindTooltip(route.topic)
        layers.addLayer(route_layer);
      }
    }
  }
}

function onRegionMarkerClick(e) {
  document.getElementById('region-selection').value = e.target._tooltip._content;
  filterData();
}

Papa.parse(regions_csv_file, {
  delimiter: ",",
  quoteChar: '"',
  header: true,
  download: true,
  complete: function(results) {
    listOfRegions = results.data;
  }
});

Papa.parse(pois_csv_file, {
  delimiter: ",",
  quoteChar: '"',
  header: true,
  download: true,
  complete: function(results) {
    listOfPOIs = results.data;
  }
});

Papa.parse(routes_csv_file, {
  delimiter: ",",
  quoteChar: '"',
  header: true,
  download: true,
  complete: function(results) {
    listOfRoutes = results.data;
  }
});

Papa.parse(summits_csv_file, {
  delimiter: ",",
  quoteChar: '"',
  header: true,
  download: true,
  complete: function(results) {
    listOfSummits = results.data;
  }
});

Papa.parse(photos_csv_file, {
  delimiter: ",",
  quoteChar: '"',
  header: true,
  download: true,
  complete: function(results) {
    listOfPhotos = results.data;
    run();
  }
});

const run = function() {
  var selectElement = document.getElementById('region-selection');
  for(var region of listOfRegions) {
    var opt = document.createElement('option');
    opt.value = region.name;
    if (region.name == default_region) {
      opt.selected = "selected";
    }
    opt.innerHTML = region.name;
    selectElement.appendChild(opt);
  }

  layers = new LayerGroup([]).addTo(map);

  filterData();

  document.getElementById('region-selection').addEventListener('change', filterData);
  document.getElementById('visited-filter').addEventListener('change', filterData);
  document.getElementById('unvisited-filter').addEventListener('change', filterData);
  document.getElementById('show-regions').addEventListener('change', filterData);
  document.getElementById('show-pois').addEventListener('change', filterData);
  document.getElementById('show-routes').addEventListener('change', filterData);
  document.getElementById('show-photos').addEventListener('change', filterData);
}
