import React, { useState, useEffect } from 'react';
import { getTranslation } from '../utils/translations';

const HospitalForm = ({ initialData, onSave, language, onCancel }) => {
  const [hospital, setHospital] = useState({
    nom: '',
    pays: '',
    ville: '',
    active: true
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    if (initialData) {
      setHospital({
        nom: initialData.nom || '',
        pays: initialData.pays || '',
        ville: initialData.ville || '',
        active: initialData.active !== undefined ? initialData.active : true
      });
    }
    setMessage('');
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setHospital((prev) => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    if (message) setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Validation des champs obligatoires
      if (!hospital.nom || !hospital.pays || !hospital.ville) {
        setMessage("❌ Veuillez remplir tous les champs obligatoires.");
        return;
      }

      const payload = {
        ...hospital
      };

      if (onSave) {
        await onSave(payload);
        setMessage('✅ Hôpital enregistré avec succès !');
      }
    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
      setMessage("❌ Erreur lors de l'enregistrement de l'hôpital.");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {initialData
          ? getTranslation("modifierHospital", language)
          : getTranslation("enregistrerHospital", language)}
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
          {/* Nom */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("hospitalName", language)} *
            </label>
            <input
              type="text"
              name="nom"
              value={hospital.nom}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={getTranslation("hospitalNamePlaceholder", language)}
              required
            />
          </div>

          {/* Pays */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("country", language)} *
            </label>
            <select
              name="pays"
              value={hospital.pays}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">{getTranslation("chooseCountry", language)}</option>
              <option value="Sénégal">🇸🇳 Sénégal</option>
              <option value="Gambie">🇬🇲 Gambie</option>
              <option value="Guinée-Bissau">🇬🇼 Guinée-Bissau</option>
              <option value="Mali">🇲🇱 Mali</option>
              <option value="Guinée">🇬🇳 Guinée</option>
              <option value="Côte d'Ivoire">🇨🇮 Côte d'Ivoire</option>
              <option value="France">🇫🇷 France</option>
              <option value="Autre">🌍 {getTranslation("other", language)}</option>
            </select>
          </div>

          {/* Ville */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("city", language)} *
            </label>
            <input
              type="text"
              name="ville"
              value={hospital.ville}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={getTranslation("cityPlaceholder", language)}
              required
            />
          </div>

          {/* Statut Actif */}
          <div className="md:col-span-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="active"
                checked={hospital.active}
                onChange={handleChange}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="font-medium text-gray-700">
                {getTranslation("active", language)}
              </span>
            </label>
            <p className="text-sm text-gray-500 mt-1">
              {getTranslation("hospitalActiveDescription", language)}
            </p>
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

export default HospitalForm;