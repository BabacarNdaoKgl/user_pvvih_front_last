import api from './api';

export const getAllDoctors = async () => {
  try {
    const response = await api.get('/doctors');
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des médecins:', error);
    throw error;
  }
};

export const getDoctorById = async (id) => {
  try {
    const response = await api.get(`/doctors/${id}`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération du médecin:', error);
    throw error;
  }
};

export const createDoctor = async (doctorData) => {
  try {
    const response = await api.post('/doctors', doctorData);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la création du médecin:', error);
    throw error;
  }
};

export const updateDoctor = async (id, doctorData) => {
  try {
    const response = await api.put(`/doctors/${id}`, doctorData);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour du médecin:', error);
    throw error;
  }
};
export const getHopitauxDisponibles = async () => {
  try {
    const response = await api.get('/doctors/hopitaux-disponibles');
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des hôpitaux:', error);
    throw error;
  }
};
export const deleteDoctor = async (id) => {
  try {
    const response = await api.delete(`/doctors/${id}`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la suppression du médecin:', error);
    throw error;
  }
};

export const deleteDoctorService = deleteDoctor;