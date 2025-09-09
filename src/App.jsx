import React, { useState, useEffect, useContext } from "react";
import Header from "./assets/components/Header";
import Login from "./assets/components/Login";
import PatientForm from "./assets/components/PatientForm";
import PatientList from "./assets/components/PatientList";
// Vérifiez que ces chemins sont corrects
import AssistantForm from "./assets/components/AssistantForm";
import AssistantList from "./assets/components/AssistantList";
import DoctorForm from "./assets/components/DoctorForm";
import DoctorList from "./assets/components/DoctorList";
import MemberForm from "./assets/components/MemberForm";
import MemberList from "./assets/components/MemberList"; // Import correct
import AssociationForm from "./assets/components/AssociationForm";
import AssociationList from "./assets/components/AssociationList";
import HospitalForm from "./assets/components/HospitalForm";
import HospitalList from "./assets/components/HospitalList";
import { AuthContext } from "./assets/components/AuthContext";
import { getTranslation } from "./assets/utils/translations";

// Supprimez cette ligne en double
// import { AuthProvider } from './assets/components/AuthProvider';

import {
  createPatient,
  getAllPatients,
  updatePatient,
  deletePatient as deletePatientService,
} from "./assets/components/patientService";


import {
  createAssistant,
  getAllAssistants,
  updateAssistant,
  deleteAssistant as deleteAssistantService,
} from "./assets/services/assistantService";

import {
  createDoctor,
  getAllDoctors,
  updateDoctor,
  deleteDoctor as deleteDoctorService,
} from "./assets/services/doctorService";

import {
  createMember,
  getAllMembers,
  updateMember,
  deleteMember as deleteMemberService,
} from "./assets/services/memberService";

import {
  createAssociation,
  getAllAssociations,
  updateAssociation,
  deleteAssociation as deleteAssociationService,
} from "./assets/services/associationService";

import {
  createHospital,
  getAllHospitals,
  updateHospital,
  deleteHospital as deleteHospitalService,
} from "./assets/services/hospitalService";

function App() {
  const { isAuthenticated, user, loading } = useContext(AuthContext);
  // ... le reste de votre code

  const [currentView, setCurrentView] = useState("home");
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [members, setMembers] = useState([]);
  const [associations, setAssociations] = useState([]);
  const [assistants, setAssistants] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [editingPatient, setEditingPatient] = useState(null);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  // Ajoutez cette ligne avec les autres états d'édition
  const [editingAssistant, setEditingAssistant] = useState(null);
  const [editingAssociation, setEditingAssociation] = useState(null);
  const [editingHospital, setEditingHospital] = useState(null);
  const [language, setLanguage] = useState("fr");
  const [selectedPatient, setSelectedPatient] = useState(null);


  // --- Chargement langue ---
  useEffect(() => {
    const savedLanguage = localStorage.getItem("selectedLanguage");
    if (savedLanguage && ["fr", "en", "pt"].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  // --- Chargement patients ---
  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchPatients = async () => {
      try {
        const data = await getAllPatients();
        setPatients(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("❌ Erreur lors du chargement des patients :", error);
      }
    };
    fetchPatients();
  }, [isAuthenticated]);

   useEffect(() => {
      if (!isAuthenticated) return;
      const fetchAssistants = async () => {
        try {
          const data = await getAllAssistants();
          setAssistants(Array.isArray(data) ? data : []);
        } catch (error) {
          console.error("❌ Erreur lors du chargement des patients :", error);
        }
      };
      fetchAssistants();
    }, [isAuthenticated]);
  // --- Chargement doctors ---
  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchDoctors = async () => {
      try {
        const data = await getAllDoctors();
        setDoctors(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("❌ Erreur lors du chargement des médecins :", error);
      }
    };
    fetchDoctors();
  }, [isAuthenticated]);

  // --- Chargement members ---
// --- Chargement members ---
useEffect(() => {
  console.log("🔄 useEffect déclenché - isAuthenticated:", isAuthenticated);

  if (!isAuthenticated) {
    console.log("🔒 Non authentifié - Arrêt du chargement des membres");
    return;
  }

  console.log("✅ Authentifié - Début du chargement des membres");

  const fetchMembers = async () => {
    try {
      console.log("📡 Appel à getAllMembers()...");
      const data = await getAllMembers();
      console.log("✅ Réponse de getAllMembers():", data);

      // Vérification approfondie
      if (data === undefined) {
        console.warn("⚠️ Les données sont undefined");
        setMembers([]);
        return;
      }

      if (data === null) {
        console.warn("⚠️ Les données sont null");
        setMembers([]);
        return;
      }

      console.log("🔍 Analyse détaillée des données:");
      console.log("Type de données:", typeof data);
      console.log("Est un array?", Array.isArray(data));

      let membersData = [];

      if (Array.isArray(data)) {
        membersData = data;
        console.log(`📊 ${data.length} membres dans le tableau principal`);
      }
      else if (data && typeof data === 'object') {
        console.log("Clés de l'objet:", Object.keys(data));

        // Recherche de tableaux dans les propriétés de l'objet
        for (const key in data) {
          if (Array.isArray(data[key])) {
            console.log(`📦 Tableau trouvé dans la clé '${key}':`, data[key]);
            membersData = data[key];
            break;
          }
        }

        if (membersData.length === 0) {
          console.warn("⚠️ Aucun tableau trouvé dans l'objet, exploration complète:", data);
        }
      }

      console.log("🎯 Données finales pour setMembers:", membersData);
      setMembers(membersData);

    } catch (error) {
      console.error("❌ Erreur lors du chargement des membres :", error);

      // Données mock pour tester l'affichage
      const mockData = [
        {
          id: 1,
          code: "MEMTEST",
          pseudo: "MBRTEST",
          associationCode: "ASSO001",
          associationPseudo: "Test Association",
          utilisateurId: 46,
          nomUtilisateur: "Fatima",
          prenomUtilisateur: "Mbaye",
          emailUser: "MEMBRE_LU1JFB",
          nomCompletUtilisateur: "Mbaye Fatima"
        },
        {
          id: 2,
          code: "MEMTEST2",
          pseudo: "MBRTEST2",
          associationCode: "ASSO002",
          associationPseudo: "Test Association 2",
          utilisateurId: 47,
          nomUtilisateur: "Diallo",
          prenomUtilisateur: "Amadou",
          emailUser: "amadou.diallo@example.com",
          nomCompletUtilisateur: "Amadou Diallo"
        }
      ];

      console.log("🔄 Utilisation des données mock pour test");
      setMembers(mockData);
    }
  };

  fetchMembers();
}, [isAuthenticated]);

  // --- Chargement associations ---
  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchAssociations = async () => {
      try {
        const data = await getAllAssociations();
        setAssociations(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("❌ Erreur lors du chargement des associations :", error);
      }
    };
    fetchAssociations();
  }, [isAuthenticated]);

  // --- Chargement hospitals ---
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchHospitals = async () => {
      try {
        console.log('🔄 Début du chargement des hôpitaux...');
        console.log('Token:', localStorage.getItem('token'));

        const data = await getAllHospitals();
        console.log('✅ Hôpitaux chargés avec succès:', data);

        setHospitals(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('❌ Erreur complète lors du chargement des hôpitaux:', error);
        console.error('Message:', error.message);
        console.error('Response data:', error.response?.data);

        // Affichez un message d'erreur à l'utilisateur
        alert('Erreur lors du chargement des hôpitaux: ' + error.message);
      }
    };

    fetchHospitals();
  }, [isAuthenticated]);

  // --- Gestion patients ---
  const handlePatientSave = async (patientData) => {
    try {
      if (editingPatient) {
        await updatePatient(editingPatient.codePatient, patientData);
        setPatients((prev) =>
          prev.map((p) =>
            p.codePatient === editingPatient.codePatient ? patientData : p
          )
        );
      } else {
        const savedPatient = await createPatient(patientData);
        setPatients((prev) => [...prev, savedPatient]);
      }
      setEditingPatient(null);
      setCurrentView("patientList");
    } catch (error) {
      console.error("❌ Erreur API patient :", error);
    }
  };




  const handleDossierCreated = (dossier) => {
    console.log("✅ Dossier créé :", dossier);
    setSelectedDossier(dossier);
    setCurrentView("DossierView");
  };

  const handlePatientCancel = () => {
    setEditingPatient(null);
    setCurrentView("patientList");
  };

  const handleEditPatient = (patient) => {
    setEditingPatient(patient);
    setCurrentView("addPatient");
  };

  const handleViewPatient = (patient) => {
    setSelectedPatient(patient);
    setCurrentView("PatientView");
  };

  const handleDeletePatient = async (codePatient) => {
    try {
      await deletePatientService(codePatient);
      setPatients((prev) => prev.filter((p) => p.codePatient !== codePatient));
    } catch (error) {
      console.error("❌ Erreur suppression patient :", error);
    }
  };



  // --- Gestion doctors ---
  const handleDoctorSave = async (doctorData) => {
    try {
      if (editingDoctor) {
        await updateDoctor(editingDoctor.id, doctorData);
        setDoctors((prev) =>
          prev.map((d) => (d.id === editingDoctor.id ? doctorData : d))
        );
      } else {
        const savedDoctor = await createDoctor(doctorData);
        setDoctors((prev) => [...prev, savedDoctor]);
      }
      setEditingDoctor(null);
      setCurrentView("doctorList");
    } catch (error) {
      console.error("❌ Erreur API docteur :", error);
    }
  };

  const handleDoctorCancel = () => {
    setEditingDoctor(null);
    setCurrentView("doctorList");
  };

  const handleEditDoctor = (doctor) => {
    setEditingDoctor(doctor);
    setCurrentView("addDoctor");
  };

  const handleDeleteDoctor = async (id) => {
    try {
      await deleteDoctorService(id);
      setDoctors((prev) => prev.filter((d) => d.id !== id));
    } catch (error) {
      console.error("❌ Erreur suppression docteur :", error);
    }
  };

const handleDeleteAssistant = async (codeAssistant) => {
  try {
    await deleteAssistantService(codeAssistant);
    setAssistants((prev) => prev.filter((a) => a.codeAssistant !== codeAssistant));
  } catch (error) {
    console.error("❌ Erreur suppression assistant :", error);
  }
};
// --- Gestion assistants ---
const handleAssistantCancel = () => {
  setEditingAssistant(null);
  setCurrentView("assistantList");
};

const handleEditAssistant = (assistant) => {
  setEditingAssistant(assistant);
  setCurrentView("addAssistant");
};

// Votre fonction handleAssistantSave existe déjà, assurez-vous qu'elle est correcte :
const handleAssistantSave = async (assistantData) => {
  try {
    if (editingAssistant) {
      await updateAssistant(editingAssistant.codeAssistant, assistantData);
      setAssistants((prev) =>
        prev.map((a) =>
          a.codeAssistant === editingAssistant.codeAssistant ? assistantData : a
        )
      );
    } else {
      const savedAssistant = await createAssistant(assistantData);
      setAssistants((prev) => [...prev, savedAssistant]);
    }
    setEditingAssistant(null);
    setCurrentView("assistantList");
  } catch (error) {
    console.error("❌ Erreur API assistant :", error);
  }
};
  // --- Gestion members ---
  const handleMemberSave = async (memberData) => {
    try {
      if (editingMember) {
        await updateMember(editingMember.id, memberData);
        setMembers((prev) =>
          prev.map((m) => (m.id === editingMember.id ? memberData : m))
        );
      } else {
        const savedMember = await createMember(memberData);
        setMembers((prev) => [...prev, savedMember]);
      }
      setEditingMember(null);
      setCurrentView("memberList");
    } catch (error) {
      console.error("❌ Erreur API membre :", error);
    }
  };

// Dans votre composant App
const [availableHospitals, setAvailableHospitals] = useState([]);

// Ajoutez cet useEffect pour charger les hôpitaux disponibles
useEffect(() => {
  if (!isAuthenticated) return;

  const fetchAvailableHospitals = async () => {
    try {
      console.log('🔄 Chargement des hôpitaux disponibles...');
      const data = await getHopitauxDisponibles();
      console.log('✅ Hôpitaux disponibles chargés:', data);
      setAvailableHospitals(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des hôpitaux disponibles:', error);
      // Fallback: utiliser la liste complète des hôpitaux
      setAvailableHospitals(hospitals.filter(h => h.active));
    }
  };

  fetchAvailableHospitals();
}, [isAuthenticated, hospitals]); // Dépend de hospitals pour le fallback


const [availableHospitalAssist, setAvailableHospitalAssist] = useState([]);

// Ajoutez cet useEffect pour charger les hôpitaux disponibles
useEffect(() => {
  if (!isAuthenticated) return;

  const fetchAvailableHospitalAssist = async () => {
    try {
      console.log('🔄 Chargement des hôpitaux disponibles...');
      const data = await getHopitauxDisponibles();
      console.log('✅ Hôpitaux disponibles chargés:', data);
      setAvailableHospitalAssist(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des hôpitaux disponibles:', error);
      // Fallback: utiliser la liste complète des hôpitaux
      setAvailableHospitalAssist(hospitals.filter(h => h.active));
    }
  };

  fetchAvailableHospitalAssist();
}, [isAuthenticated, hospitals]); // Dépend de hospitals pour le fallback


  const handleMemberCancel = () => {
    setEditingMember(null);
    setCurrentView("memberList");
  };

  const handleEditMember = (member) => {
    setEditingMember(member);
    setCurrentView("addMember");
  };

  const handleDeleteMember = async (id) => {
    try {
      await deleteMemberService(id);
      setMembers((prev) => prev.filter((m) => m.id !== id));
    } catch (error) {
      console.error("❌ Erreur suppression membre :", error);
    }
  };

  // --- Gestion associations ---
  const handleAssociationSave = async (associationData) => {
    try {
      if (editingAssociation) {
        await updateAssociation(editingAssociation.id, associationData);
        setAssociations((prev) =>
          prev.map((a) => (a.id === editingAssociation.id ? associationData : a))
        );
      } else {
        const savedAssociation = await createAssociation(associationData);
        setAssociations((prev) => [...prev, savedAssociation]);
      }
      setEditingAssociation(null);
      setCurrentView("associationList");
    } catch (error) {
      console.error("❌ Erreur API association :", error);
    }
  };

  const handleAssociationCancel = () => {
    setEditingAssociation(null);
    setCurrentView("associationList");
  };

  const handleEditAssociation = (association) => {
    setEditingAssociation(association);
    setCurrentView("addAssociation");
  };

  const handleDeleteAssociation = async (id) => {
    try {
      await deleteAssociationService(id);
      setAssociations((prev) => prev.filter((a) => a.id !== id));
    } catch (error) {
      console.error("❌ Erreur suppression association :", error);
    }
  };

  // --- Gestion hospitals ---
  const handleHospitalSave = async (hospitalData) => {
    try {
      if (editingHospital) {
        await updateHospital(editingHospital.id, hospitalData);
        setHospitals((prev) =>
          prev.map((h) => (h.id === editingHospital.id ? hospitalData : h))
        );
      } else {
        const savedHospital = await createHospital(hospitalData);
        setHospitals((prev) => [...prev, savedHospital]);
      }
      setEditingHospital(null);
      setCurrentView("hospitalList");
    } catch (error) {
      console.error("❌ Erreur API hôpital :", error);
    }
  };

  const handleHospitalCancel = () => {
    setEditingHospital(null);
    setCurrentView("hospitalList");
  };

  const handleEditHospital = (hospital) => {
    setEditingHospital(hospital);
    setCurrentView("addHospital");
  };

  const handleDeleteHospital = async (id) => {
    try {
      await deleteHospitalService(id);
      setHospitals((prev) => prev.filter((h) => h.id !== id));
    } catch (error) {
      console.error("❌ Erreur suppression hôpital :", error);
    }
  };

  // --- Navigation / Langue ---
  const handleMenuSelect = (view) => setCurrentView(view);
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("selectedLanguage", newLanguage);

}
  // --- Contenu principal ---
  const renderContent = () => {
    switch (currentView) {
      case "addPatient":
        return (
          <PatientForm
            initialData={editingPatient}
            onSave={handlePatientSave}
            onCancel={handlePatientCancel}
            language={language}
          />
        );
      case "patientList":
        return (
          <PatientList
            patients={patients}
            language={language}
            onEdit={handleEditPatient}
            onDelete={handleDeletePatient}
            onView={handleViewPatient}
          />
        );
     case "PatientView":
        return (
          <PatientView
            patient={selectedPatient}
            onUpdate={async () => {
              const data = await getAllPatients();
              setPatients(Array.isArray(data) ? data : []);
              setCurrentView("patientList");
            }}
            language={language}
          />
        );
      case "addDoctor":
        return (
          <DoctorForm
            initialData={editingDoctor}
             hospitals={availableHospitals}
            onSave={handleDoctorSave}
            onCancel={handleDoctorCancel}
            language={language}
          />
        );
    // Ajoutez ces cas dans le switch statement
    case "addAssistant":
      return (
        <AssistantForm
          initialData={editingAssistant}
          onSave={handleAssistantSave}
          hospitals={availableHospitalAssist}
          onCancel={handleAssistantCancel}
          language={language}
          hospitals={hospitals}
        />
      );
    case "assistantList":
      return (
        <AssistantList
          assistants={assistants}
          language={language}
          onEdit={handleEditAssistant}
          onDelete={handleDeleteAssistant}
        />
      );
      case "doctorList":
        return (
          <DoctorList
            doctors={doctors}
            language={language}
            onEdit={handleEditDoctor}
            onDelete={handleDeleteDoctor}
          />
        );
      case "addMember":
        return (
          <MemberForm
            initialData={editingMember}
            onSave={handleMemberSave}
            onCancel={handleMemberCancel}
            language={language}
          />
        );
    case "memberList":
      return (
        <MemberList
          members={members}
          language={language}
          onEdit={handleEditMember}
          onDelete={handleDeleteMember}
          associations={associations}
        />
      );
      case "addAssociation":
        return (
          <AssociationForm
            initialData={editingAssociation}
            onSave={handleAssociationSave}
            onCancel={handleAssociationCancel}
            language={language}
          />
        );
      case "associationList":
        return (
          <AssociationList
            associations={associations}
            language={language}
            onEdit={handleEditAssociation}
            onDelete={handleDeleteAssociation}
          />
        );
      case "addHospital":
        return (
          <HospitalForm
            initialData={editingHospital}
            onSave={handleHospitalSave}
            onCancel={handleHospitalCancel}
            language={language}
          />
        );
      case "hospitalList":
        return (
          <HospitalList
            hospitals={hospitals}
            language={language}
            onEdit={handleEditHospital}
            onDelete={handleDeleteHospital}
          />
        );

      default:
        return (
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="bg-white rounded-lg shadow-lg p-12">
              <h1 className="text-3xl font-bold text-gray-900 mb-4 break-words">
                {getTranslation("medicalManagementSystem", language) ||
                  "Medical Management System"}
              </h1>
              <p className="text-lg text-gray-600 mb-8 break-words">
                {getTranslation("systemDescription", language) ||
                  "Welcome to the medical management system"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">
                <div className="p-6 border rounded-lg hover:shadow-md">
                  <div className="text-green-600 text-3xl font-bold mb-2">
                    {patients.length}
                  </div>
                  <div className="text-gray-600 break-words">
                    {getTranslation("totalPatients", language) || "Total Patients"}
                  </div>
                </div>
                <div className="p-6 border rounded-lg hover:shadow-md">
                  <div className="text-blue-600 text-3xl font-bold mb-2">
                    {doctors.length}
                  </div>
                  <div className="text-gray-600 break-words">
                    {getTranslation("totalDoctors", language) || "Total Doctors"}
                  </div>
                </div>
                <div className="p-6 border rounded-lg hover:shadow-md">
                  <div className="text-purple-600 text-3xl font-bold mb-2">
                    {members.length}
                  </div>
                  <div className="text-gray-600 break-words">
                    {getTranslation("totalMembers", language) || "Total Members"}
                  </div>
                </div>
                <div className="p-6 border rounded-lg hover:shadow-md">
                  <div className="text-orange-600 text-3xl font-bold mb-2">
                    {associations.length}
                  </div>
                  <div className="text-gray-600 break-words">
                    {getTranslation("totalAssociations", language) || "Total Associations"}
                  </div>
                </div>
                <div className="p-6 border rounded-lg hover:shadow-md">
                  <div className="text-red-600 text-3xl font-bold mb-2">
                    {hospitals.length}
                  </div>
                  <div className="text-gray-600 break-words">
                    {getTranslation("totalHospitals", language) || "Total Hospitals"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  if (loading) return <div className="text-center py-20">Chargement...</div>;

  if (!isAuthenticated) return <Login />;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onMenuSelect={handleMenuSelect}
        language={language}
        onLanguageChange={handleLanguageChange}
        patientCount={patients.length}
        doctorCount={doctors.length}
        memberCount={members.length}
        assistantCount={assistants.length} // AJOUTEZ CETTE LIGNE
        associationCount={associations.length}
        hospitalCount={hospitals.length}
      />
      <main className="py-8 px-4">{renderContent()}</main>
    </div>
  );
}

export default App;