import React, { useState, useEffect } from 'react';
import { getTranslation } from '../utils/translations';

const DoctorForm = ({ initialData, onSave, language, onCancel, hospitals = [] }) => {
  const [doctor, setDoctor] = useState({
    email: '',
    fonction: '',
    lieuExercice: '',
    telephone: '',
    nomUtilisateur: '',
    prenomUtilisateur: '',
    nationaliteUtilisateur: '',
    password: '',
    hopitalId: '',
    sexe: '',
    statutMatrimoniale: ''
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    if (initialData) {
      setDoctor({
        email: initialData.email || '',
        fonction: initialData.fonction || '',
        lieuExercice: initialData.lieuExercice || '',
        telephone: initialData.telephone || '',
        nomUtilisateur: initialData.nomUtilisateur || '',
        prenomUtilisateur: initialData.prenomUtilisateur || '',
        nationaliteUtilisateur: initialData.nationaliteUtilisateur || '',
        password: '',
        hopitalId: initialData.hopitalId || '',
        sexe: initialData.sexe || '',
        statutMatrimoniale: initialData.statutMatrimoniale || ''
      });
    }
    setMessage('');
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoctor((prev) => ({ ...prev, [name]: value }));
    if (message) setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Validation des champs obligatoires
      if (!doctor.email || !doctor.fonction || !doctor.lieuExercice ||
          !doctor.nomUtilisateur || !doctor.prenomUtilisateur) {
        setMessage("❌ Veuillez remplir tous les champs obligatoires.");
        return;
      }

      // Validation de l'hôpital obligatoire
      if (!doctor.hopitalId) {
        setMessage("❌ La sélection d'un hôpital est obligatoire.");
        return;
      }

      if (!initialData && !doctor.password) {
        setMessage("❌ Le mot de passe est obligatoire pour la création.");
        return;
      }

      if (doctor.password && doctor.password.length < 6) {
        setMessage("❌ Le mot de passe doit contenir au moins 6 caractères.");
        return;
      }

      const payload = {
        ...doctor,
        hopitalId: parseInt(doctor.hopitalId, 10)
      };

      if (onSave) {
        await onSave(payload);
        setMessage('✅ Médecin enregistré avec succès !');

        // Réinitialiser le formulaire après succès si c'est une création
        if (!initialData) {
          setDoctor({
            email: '',
            fonction: '',
            lieuExercice: '',
            telephone: '',
            nomUtilisateur: '',
            prenomUtilisateur: '',
            nationaliteUtilisateur: '',
            password: '',
            hopitalId: '',
            sexe: '',
            statutMatrimoniale: ''
          });
        }
      }
    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
      setMessage("❌ Erreur lors de l'enregistrement du médecin.");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {initialData
          ? getTranslation("modifierDoctor", language)
          : getTranslation("enregistrerDoctor", language)}
      </h2>

      {message && (
        <div className={`mb-4 p-3 rounded ${
          message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Hôpital - OBLIGATOIRE */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("hospital", language)} *
            </label>
            <select
              name="hopitalId"
              value={doctor.hopitalId}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">{getTranslation("chooseHospital", language)}</option>
              {hospitals
                .filter(hospital => hospital.active) // Filtrer seulement les hôpitaux actifs
                .map((hospital) => (
                  <option key={hospital.id} value={hospital.id}>
                    {hospital.nom} - {hospital.ville} ({hospital.pays})
                  </option>
                ))
              }
            </select>
            <small className="text-gray-500 text-sm">
              {getTranslation("hospitalRequired", language)}
            </small>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("email", language)} *
            </label>
            <input
              type="email"
              name="email"
              value={doctor.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="doctor@example.com"
              required
            />
          </div>

          {/* Fonction */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("function", language)} *
            </label>
            <input
              type="text"
              name="fonction"
              value={doctor.fonction}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Médecin généraliste"
              required
            />
          </div>

          {/* Lieu d'exercice */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("workplace", language)} *
            </label>
            <input
              type="text"
              name="lieuExercice"
              value={doctor.lieuExercice}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Service de médecine interne"
              required
            />
          </div>

          {/* Téléphone */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("phone", language)}
            </label>
            <input
              type="tel"
              name="telephone"
              value={doctor.telephone}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="771234567"
            />
          </div>

          {/* Nom */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("lastName", language)} *
            </label>
            <input
              type="text"
              name="nomUtilisateur"
              value={doctor.nomUtilisateur}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Dupont"
              required
            />
          </div>

          {/* Prénom */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("firstName", language)} *
            </label>
            <input
              type="text"
              name="prenomUtilisateur"
              value={doctor.prenomUtilisateur}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Jean"
              required
            />
          </div>

          {/* Nationalité */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("nationality", language)}
            </label>
            <select
              name="nationaliteUtilisateur"
              value={doctor.nationaliteUtilisateur}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{getTranslation("choose", language)}</option>
              <option value="Sénégalaise">🇸🇳 {getTranslation("senegalese", language)}</option>
              <option value="Française">🇫🇷 {getTranslation("french", language)}</option>
              <option value="Malien(ne)">🇲🇱 {getTranslation("malian", language)}</option>
              <option value="Ivoirien(ne)">🇨🇮 {getTranslation("ivorian", language)}</option>
              <option value="Autre">🌍 {getTranslation("other", language)}</option>
            </select>
          </div>

          {/* Sexe */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("gender", language)}
            </label>
            <select
              name="sexe"
              value={doctor.sexe}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{getTranslation("choose", language)}</option>
              <option value="M">{getTranslation("male", language)}</option>
              <option value="F">{getTranslation("female", language)}</option>
            </select>
          </div>

          {/* Statut Matrimonial */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("maritalStatus", language)}
            </label>
            <select
              name="statutMatrimoniale"
              value={doctor.statutMatrimoniale}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">{getTranslation("choose", language)}</option>
              <option value="Célibataire">{getTranslation("single", language)}</option>
              <option value="Marié(e)">{getTranslation("married", language)}</option>
              <option value="Divorcé(e)">{getTranslation("divorced", language)}</option>
              <option value="Veuf/Veuve">{getTranslation("widowed", language)}</option>
            </select>
          </div>

          {/* Mot de passe */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("password", language)} {!initialData && '*'}
            </label>
            <input
              type="password"
              name="password"
              value={doctor.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={initialData ? "Laisser vide pour ne pas changer" : "Mot de passe (min. 6 caractères)"}
              required={!initialData}
              minLength={6}
            />
            {initialData && (
              <small className="text-gray-500 text-sm">
                {getTranslation("passwordLeaveBlank", language)}
              </small>
            )}
          </div>
        </div>

        {/* Boutons */}
        <div className="flex justify-end space-x-4 pt-6">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors"
          >
            {getTranslation("cancel", language)}
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {getTranslation("save", language)}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DoctorForm;