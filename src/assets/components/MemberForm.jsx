import React, { useState, useEffect } from 'react';
import { getTranslation } from '../utils/translations';
import { associationService } from '../services/api';

const MemberForm = ({ initialData, onSave, language, onCancel, utilisateurs = [] }) => {
  const [membre, setMembre] = useState({
    associationCode: '',
    utilisateurId: '',
    emailUser: '',
    nomUtilisateur: '',
    prenomUtilisateur: ''
  });

  const [associations, setAssociations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [selectedOption, setSelectedOption] = useState('existing');

  // Charger les associations au montage du composant
  useEffect(() => {
    const fetchAssociations = async () => {
      try {
        setLoading(true);
        const data = await associationService.getAllAssociations();
        setAssociations(data);
      } catch (error) {
        console.error("Erreur lors du chargement des associations:", error);
        setMessage("❌ " + getTranslation("errorLoadingAssociations", language));
      } finally {
        setLoading(false);
      }
    };

    fetchAssociations();
  }, [language]);

  useEffect(() => {
    if (initialData) {
      setMembre({
        associationCode: initialData.associationCode || '',
        utilisateurId: initialData.utilisateurId || '',
        emailUser: initialData.emailUser || '',
        nomUtilisateur: initialData.nomUtilisateur || '',
        prenomUtilisateur: initialData.prenomUtilisateur || ''
      });

      if (initialData.utilisateurId) {
        setSelectedOption('existing');
      } else if (initialData.emailUser) {
        setSelectedOption('new');
      }
    }
    setMessage('');
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMembre((prev) => ({ ...prev, [name]: value }));
    if (message) setMessage('');
  };

  const handleOptionChange = (option) => {
    setSelectedOption(option);
    if (option === 'existing') {
      setMembre(prev => ({ ...prev, emailUser: '', nomUtilisateur: '', prenomUtilisateur: '' }));
    } else {
      setMembre(prev => ({ ...prev, utilisateurId: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!membre.associationCode) {
        setMessage("❌ " + getTranslation("selectAssociation", language));
        return;
      }

      if (selectedOption === 'existing' && !membre.utilisateurId) {
        setMessage("❌ " + getTranslation("selectUser", language));
        return;
      }

      if (selectedOption === 'new' && (!membre.emailUser || !membre.nomUtilisateur || !membre.prenomUtilisateur)) {
        setMessage("❌ " + getTranslation("fillAllUserFields", language));
        return;
      }

      const payload = {
        ...membre,
        utilisateurId: selectedOption === 'existing' ? parseInt(membre.utilisateurId, 10) : null,
        associationCode: membre.associationCode
      };

      if (onSave) {
        await onSave(payload);
        setMessage('✅ ' + getTranslation("memberSavedSuccess", language));
      }
    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
      setMessage("❌ " + getTranslation("errorSavingMember", language));
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {initialData
          ? getTranslation("modifierMembre", language)
          : getTranslation("enregistrerMembre", language)}
      </h2>

      {message && (
        <div className={`mb-4 p-3 rounded ${
          message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Sélection de l'association */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            {getTranslation("association", language)} *
          </label>
          {loading ? (
            <div className="w-full p-3 border border-gray-300 rounded-lg bg-gray-100 animate-pulse">
              {getTranslation("loadingAssociations", language)}
            </div>
          ) : associations.length === 0 ? (
            <div className="w-full p-3 border border-gray-300 rounded-lg bg-yellow-50 text-yellow-700">
              {getTranslation("noAssociationsAvailable", language)}
            </div>
          ) : (
            <select
              name="associationCode"
              value={membre.associationCode}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">{getTranslation("chooseAssociation", language)}</option>
              {associations.map((association) => (
                <option key={association.codeAssociation} value={association.codeAssociation}>
                  {association.pseudo} - {association.ville}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Choix du type d'utilisateur */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            {getTranslation("userType", language)}
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="userType"
                value="existing"
                checked={selectedOption === 'existing'}
                onChange={() => handleOptionChange('existing')}
                className="mr-2"
              />
              {getTranslation("existingUser", language)}
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="userType"
                value="new"
                checked={selectedOption === 'new'}
                onChange={() => handleOptionChange('new')}
                className="mr-2"
              />
              {getTranslation("newUser", language)}
            </label>
          </div>
        </div>

        {selectedOption === 'existing' && (
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              {getTranslation("selectUser", language)} *
            </label>
            <select
              name="utilisateurId"
              value={membre.utilisateurId}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required={selectedOption === 'existing'}
            >
              <option value="">{getTranslation("chooseUser", language)}</option>
              {utilisateurs.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.prenom} {user.nom} ({user.username})
                </option>
              ))}
            </select>
          </div>
        )}

        {selectedOption === 'new' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 font-medium text-gray-700">
                {getTranslation("email", language)} *
              </label>
              <input
                type="email"
                name="emailUser"
                value={membre.emailUser}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="utilisateur@example.com"
                required={selectedOption === 'new'}
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                {getTranslation("lastName", language)} *
              </label>
              <input
                type="text"
                name="nomUtilisateur"
                value={membre.nomUtilisateur}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Dupont"
                required={selectedOption === 'new'}
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                {getTranslation("firstName", language)} *
              </label>
              <input
                type="text"
                name="prenomUtilisateur"
                value={membre.prenomUtilisateur}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Jean"
                required={selectedOption === 'new'}
              />
            </div>
          </div>
        )}

        {/* Informations générées automatiquement */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-700 mb-2">
            {getTranslation("autoGenerated", language)}
          </h3>
          <p className="text-sm text-gray-600">
            {getTranslation("membreAutoInfo", language)}
          </p>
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
            disabled={loading || associations.length === 0}
          >
            {loading ? getTranslation("loading", language) : getTranslation("save", language)}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MemberForm;