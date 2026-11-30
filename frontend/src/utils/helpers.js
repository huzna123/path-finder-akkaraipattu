export const calculateDistanceFromHome = (destLat, destLng) => {
  const homeLat = 7.2185; 
  const homeLng = 81.8512;

  if (!destLat || !destLng) return "N/A";

  const toRad = (value) => (value * Math.PI) / 180;
  
  const R = 6371; 

  const dLat = toRad(destLat - homeLat);
  const dLng = toRad(destLng - homeLng);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(homeLat)) * Math.cos(toRad(destLat)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return `${distance.toFixed(1)} km`; 
};

export const openGoogleMaps = (lat, lng) => {
  if (lat && lng) {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(googleMapsUrl, '_blank');
  } else {
    alert("மன்னிக்கவும்! இந்த இடத்திற்கான சரியான Location (Lat, Lng) இணைக்கப்படவில்லை.");
  }
};