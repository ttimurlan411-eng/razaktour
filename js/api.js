const SUPABASE_URL = 'https://mofafnvimnrbonhzyzwr.supabase.co';
const SUPABASE_REST_URL = SUPABASE_URL + '/rest/v1';
const SUPABASE_KEY = 'sb_publishable_-xIM8PC6_8DqgY6jrbhjkg_Tys6nRZU';

const API_HEADERS = {
  apikey: SUPABASE_KEY,
  Authorization: 'Bearer ' + SUPABASE_KEY,
  'Content-Type': 'application/json',
};

async function apiFetch(table, query) {
  const url = SUPABASE_REST_URL + '/' + table + (query ? '?' + query : '');
  console.log('Request URL:', url);
  const res = await fetch(url, { headers: API_HEADERS });
  console.log('Response status:', res.status);
  console.log('Response body:', await res.clone().text());
  if (!res.ok) throw new Error(table + ' fetch failed: ' + res.status);
  return res.json();
}

async function apiInsert(table, data) {
  const url = SUPABASE_REST_URL + '/' + table;
  const headers = { ...API_HEADERS, Prefer: 'return=representation' };

  console.log('BOOKING START');
  console.log('Payload:', data);
  console.log('URL:', url);
  console.log('Headers:', headers);

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('BOOKING ERROR');
    console.error('Status:', response.status);
    console.error('Response:', errorText);
    throw new Error('Booking failed (' + response.status + '): ' + errorText);
  }

  let result = null;
  try {
    result = await response.json();
  } catch (_) {
    console.log('BOOKING SUCCESS (empty response body)');
    return null;
  }
  console.log('BOOKING SUCCESS', result);
  return result;
}

function apiFetchAll(table) {
  return apiFetch(table, 'select=*&order=created_at.asc.nullslast');
}

function apiFetchCategories() {
  return apiFetchAll('categories');
}

function apiFetchTours() {
  return apiFetchAll('tours');
}

function apiFetchDepartures(tourId) {
  const q = tourId
    ? 'select=*&tour_id=eq.' + tourId + '&order=departure_date.asc.nullslast'
    : 'select=*&order=departure_date.asc.nullslast';
  return apiFetch('departures', q);
}

function apiFetchSingleTour(tourId) {
  return apiFetch('tours', 'select=*&id=eq.' + tourId);
}

function apiInsertBooking(data) {
  return apiInsert('bookings', data);
}


