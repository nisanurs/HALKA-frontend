import client from './client'

/* ---------- Auth ---------- */
export const authAPI = {
  register: (username, email, password) =>
    client.post('/auth/register', { username, email, password }),

  login: (email, password) =>
    client.post('/auth/login', { email, password }),

  me: () => client.get('/auth/me'),
}

/* ---------- Events ---------- */
export const eventsAPI = {
  getAll: () => client.get('/events'),

  getById: (id) => client.get(`/events/${id}`),

  create: (data) => client.post('/events', data),
  // data: { title, description, date, location }

  update: (id, data) => client.put(`/events/${id}`, data),

  remove: (id) => client.delete(`/events/${id}`),
}

/* ---------- Reviews ---------- */
export const reviewsAPI = {
  getByEvent: (eventId) => client.get(`/events/${eventId}/reviews`),

  create: (eventId, data) => client.post(`/events/${eventId}/reviews`, data),
  // data: { text, rating }

  update: (eventId, reviewId, data) =>
    client.put(`/events/${eventId}/reviews/${reviewId}`, data),

  remove: (eventId, reviewId) =>
    client.delete(`/events/${eventId}/reviews/${reviewId}`),
}

export default client
