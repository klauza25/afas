import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Phone, FileText, ArrowRight, CheckCircle, Upload } from 'lucide-react';

export default function Registration() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthDate: '',
    gender: '',
    address: '',
    city: '',
    program: '',
    motivation: '',
    level: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Merci pour votre inscription ! Nous vous contacterons bientôt.');
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="hero min-h-[40vh] hero-gradient">
        <div className="hero-overlay bg-opacity-30"></div>
        <div className="hero-content text-center text-neutral-content">
          <div className="max-w-2xl">
            <h1 className="mb-5 text-4xl md:text-5xl font-bold text-white">
              Inscription
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Rejoignez l'AFAS et commencez votre parcours vers l'autonomie
            </p>
          </div>
        </div>
      </div>

      {/* Registration Form */}
      <section className="py-16 px-4 bg-base-100">
        <div className="max-w-4xl mx-auto">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl text-afas-green mb-6">
                Formulaire d'Inscription
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-xl font-semibold text-afas-green mb-4 flex items-center gap-2">
                    <User size={20} />
                    Informations Personnelles
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Prénom *</span>
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Votre prénom"
                        className="input input-bordered"
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Nom *</span>
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Votre nom"
                        className="input input-bordered"
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Email *</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                        className="input input-bordered"
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Téléphone *</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+243 XX XXX XXXX"
                        className="input input-bordered"
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Date de naissance *</span>
                      </label>
                      <input
                        type="date"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleChange}
                        className="input input-bordered"
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Genre *</span>
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="select select-bordered"
                        required
                      >
                        <option value="">Sélectionner</option>
                        <option value="male">Masculin</option>
                        <option value="female">Féminin</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-control mt-4">
                    <label className="label">
                      <span className="label-text font-medium">Adresse *</span>
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Votre adresse complète"
                      className="input input-bordered"
                      required
                    />
                  </div>

                  <div className="form-control mt-4">
                    <label className="label">
                      <span className="label-text font-medium">Ville *</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Votre ville"
                      className="input input-bordered"
                      required
                    />
                  </div>
                </div>

                {/* Program Selection */}
                <div>
                  <h3 className="text-xl font-semibold text-afas-green mb-4 flex items-center gap-2">
                    <FileText size={20} />
                    Choix du Programme
                  </h3>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Programme souhaité *</span>
                    </label>
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="select select-bordered"
                      required
                    >
                      <option value="">Sélectionner un programme</option>
                      <option value="paip">PAIP - Programme d'Accompagnement et d'Insertion Professionnelle</option>
                      <option value="kids">AFAS Kids (pour les enfants 5-15 ans)</option>
                      <option value="elykia">AFAS Elykia - Programme d'autonomie</option>
                      <option value="entrepreneuriat">Formation en Entrepreneuriat</option>
                      <option value="informatique">Formation Informatique & Bureautique</option>
                      <option value="web">Formation en Développement Web</option>
                      <option value="communication">Formation en Communication</option>
                      <option value="gestion">Formation en Gestion de Projet</option>
                      <option value="langues">Formation en Langues Étrangères</option>
                    </select>
                  </div>

                  <div className="form-control mt-4">
                    <label className="label">
                      <span className="label-text font-medium">Niveau d'études *</span>
                    </label>
                    <select
                      name="level"
                      value={formData.level}
                      onChange={handleChange}
                      className="select select-bordered"
                      required
                    >
                      <option value="">Sélectionner votre niveau</option>
                      <option value="primaire">Primaire</option>
                      <option value="secondaire">Secondaire</option>
                      <option value="superieur">Supérieur</option>
                      <option value="universitaire">Universitaire</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div className="form-control mt-4">
                    <label className="label">
                      <span className="label-text font-medium">Lettre de motivation *</span>
                    </label>
                    <textarea
                      name="motivation"
                      value={formData.motivation}
                      onChange={handleChange}
                      className="textarea textarea-bordered h-32"
                      placeholder="Expliquez-nous pourquoi vous souhaitez rejoindre ce programme..."
                      required
                    />
                  </div>
                </div>

                {/* Documents Upload */}
                <div>
                  <h3 className="text-xl font-semibold text-afas-green mb-4 flex items-center gap-2">
                    <Upload size={20} />
                    Documents à Joindre
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Pièce d'identité</span>
                      </label>
                      <input
                        type="file"
                        className="file-input file-input-bordered w-full"
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">Dernier diplôme</span>
                      </label>
                      <input
                        type="file"
                        className="file-input file-input-bordered w-full"
                      />
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Formats acceptés : PDF, JPG, PNG. Taille maximale : 5MB
                  </p>
                </div>

                {/* Submit Button */}
                <div className="form-control mt-8">
                  <button type="submit" className="btn btn-primary btn-lg">
                    Soumettre l'inscription
                    <ArrowRight size={20} />
                  </button>
                </div>

                <div className="alert alert-info mt-6">
                  <CheckCircle size={20} />
                  <span>
                    Après soumission, notre équipe vous contactera sous 48h pour 
                    la suite du processus d'inscription.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-afas-green text-center mb-12">
            Processus d'Inscription
          </h2>

          <div className="steps steps-vertical lg:steps-horizontal">
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">1. Formulaire</h3>
                <p className="text-sm text-gray-600">Remplissez le formulaire en ligne</p>
              </div>
            </div>
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">2. Confirmation</h3>
                <p className="text-sm text-gray-600">Réception de la confirmation</p>
              </div>
            </div>
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">3. Entretien</h3>
                <p className="text-sm text-gray-600">Entretien de motivation</p>
              </div>
            </div>
            <div className="step step-primary">
              <div className="text-left ml-4">
                <h3 className="font-semibold text-afas-green">4. Inscription</h3>
                <p className="text-sm text-gray-600">Validation et début</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-afas-green text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Une question sur l'inscription ?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Notre équipe est disponible pour répondre à toutes vos questions 
            et vous accompagner dans votre démarche.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-afas-green">
              Nous contacter
            </Link>
            <a href="tel:+243XXXXXXXX" className="btn btn-secondary btn-lg">
              <Phone size={20} />
              Appeler maintenant
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
