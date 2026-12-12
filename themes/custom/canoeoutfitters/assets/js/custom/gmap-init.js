function route_kml_initialize(canoe_kml_filename) {

	var theCenter = new google.maps.LatLng(44.31404426632528,-74.1214599299461);// Saranac Lake Base (below bridge)

	var myOptions = {
	  zoom: 13,
	  center: theCenter,
	  scrollwheel: false,
	  mapTypeControl: true,
	  mapTypeControlOptions: {
		style: google.maps.MapTypeControlStyle.DROPDOWN_MENU
	  },
	  mapTypeId: google.maps.MapTypeId.TERRAIN
	}
	var map = new google.maps.Map(document.getElementById("map_canvas"), myOptions);
	var ctaLayer = new google.maps.KmlLayer(canoe_kml_filename);

	ctaLayer.setMap(map);


	google.maps.event.addListener(ctaLayer, 'defaultviewport_changed', function() {
	 var bounds = ctaLayer.getDefaultViewport();
	 map.setCenter(bounds.getCenter());
	});
            
}