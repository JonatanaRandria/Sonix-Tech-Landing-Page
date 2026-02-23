import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Music, BookOpen, Zap, Headphones, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

/**
 * Sonix Tech MDG - Page d'Accueil
 * Design: Modernisme Énergétique avec Gradient Dynamique
 * Palette: Rouge (#E63946) + Bleu Profond (#1D3557) + Blanc Cassé (#F1FAEE)
 * Typographie: Montserrat (titres) + Poppins (corps)
 */

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const testimonials = [
    {
      name: "Jean Rakoto",
      role: "Musicien professionnel",
      comment: "Le son Holy Keys est indispensable pour mes lives. Qualité exceptionnelle et polyvalence incroyable.",
      rating: 5,
    },
    {
      name: "Marie Andriamampoinimerina",
      role: "Productrice MAO",
      comment: "Les formations Sonix Tech m'ont transformée. Enfin quelqu'un qui comprend vraiment le contexte malgache.",
      rating: 5,
    },
    {
      name: "Pierre Randrianampoinimerina",
      role: "Musicien en herbe",
      comment: "Grâce aux conseils personnalisés, j'ai créé mon home studio parfait. Merci Sonix Tech !",
      rating: 5,
    },
    {
      name: "Sophie Rakotondrazafy",
      role: "Artiste indépendante",
      comment: "Sonix Tech m'a aidée à trouver les bons outils pour ma production. Service excellent et écoute attentive.",
      rating: 5,
    },
    {
      name: "David Andrianaivo",
      role: "Ingénieur son",
      comment: "La location de sonorisation est impeccable. Matériel de qualité et support technique réactif.",
      rating: 5,
    },
    {
      name: "Nathalie Rasolofo",
      role: "Compositrice",
      comment: "Les formations m'ont donné une nouvelle perspective sur la création musicale. Très recommandé !",
      rating: 5,
    },
  ];

  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    toast.success("Message envoyé avec succès ! Nous vous répondrons bientôt.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Music className="w-8 h-8 text-red-500" />
            <span className="text-2xl font-bold text-gray-900">Sonix Tech</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-700 hover:text-red-500 transition">
              À propos
            </a>
            <a href="#services" className="text-gray-700 hover:text-red-500 transition">
              Services
            </a>
            <a href="#testimonials" className="text-gray-700 hover:text-red-500 transition">
              Témoignages
            </a>
            <a href="#contact" className="text-gray-700 hover:text-red-500 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Texte Hero */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold">
                  Bienvenue à Sonix Tech MDG
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                La technologie au service de <span className="text-red-500">ton art</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Découvrez les meilleurs outils de production musicale, formations professionnelles et conseils personnalisés pour développer votre art à Madagascar.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="btn-primary">
                  Découvrir nos services
                </button>
                <button className="btn-secondary">
                  En savoir plus
                </button>
              </div>
            </div>

            {/* Image Hero */}
            <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Kg74las5iRWAc3mL4LN1UJ/sandbox/cOmqy1Fpjgncb2ZK1kMdVn-img-1_1770981036000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvS2c3NGxhczVpUldBYzNtTDRMTjFVSi9zYW5kYm94L2NPbXF5MUZwamduY2IyWksxa01kVm4taW1nLTFfMTc3MDk4MTAzNjAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=VrPB3s1wwMpbdWPE8gknqG47OLkoHDxhC5SFrwYJZFEcaYYODyVevaF16OrYUX2kJqZUSB~93z9V3dJ0wQUdlaoaNtkCFdHIlb8krRJIxvN0-zfQ7Sro7ahYLvReHNMJD~nwfTfVBxkQpajH2x5kmyODE9Z~N7GwDs5q6I1JBp9KigBP3lp9rYCdvoO7RTBYfUMazcjltKL4nw7DH~U8YfF5g8pVOmO38WiaQCOqHIpGxtfiAi~7b34wQTs3y2L~Y0ett1rZTIGjgvyl-DHht2YXEnBOjOCSGWZ9RSCUNDGKMT7aV2LmJsd0-XysbbDDtzUL751VTVA2YN5to6uRyQ__"
                alt="Studio de production musicale professionnel"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Décoration géométrique */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full opacity-20 -z-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 -z-10 blur-3xl"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="section-title">Notre Histoire</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Sonix Tech MDG est née de la passion pour la musique et la technologie. Nous croyons que chaque musicien, du débutant à l'avancé, mérite accès aux meilleurs outils et formations pour développer son art.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Basés à Antananarivo, Madagascar, nous proposons une sélection rigoureuse de logiciels musicaux (DAW, VST), des formations pratiques en piano et MAO, ainsi que des conseils personnalisés pour configurer votre home studio idéal.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Notre mission : mettre la technologie au service de ton art, en te donnant les outils, les connaissances et l'accompagnement dont tu as besoin pour réussir.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <h2 className="section-title">Nos Services</h2>
          <p className="section-subtitle">
            Découvrez notre gamme complète de solutions pour musiciens et producteurs
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service Card 1 */}
            <div className="service-card group">
              <div className="mb-6 p-4 bg-red-100 rounded-lg w-fit group-hover:bg-red-200 transition">
                <Zap className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Logiciels & VST</h3>
              <p className="text-gray-600 mb-4">
                Accédez à une sélection premium de DAW et instruments virtuels de haute qualité pour votre production musicale.
              </p>
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Kg74las5iRWAc3mL4LN1UJ/sandbox/cOmqy1Fpjgncb2ZK1kMdVn-img-2_1770981028000_na1fn_c2VydmljZS1zb2Z0d2FyZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvS2c3NGxhczVpUldBYzNtTDRMTjFVSi9zYW5kYm94L2NPbXF5MUZwamduY2IyWksxa01kVm4taW1nLTJfMTc3MDk4MTAyODAwMF9uYTFmbl9jMlZ5ZG1salpTMXpiMjowZDJGeVpRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=MHuWglGipSN4Mc0DcGkts4FVn0jm8bOsLZ~7Wz5PoHzzKWaREiGwTtYJursaHA3fmC~ZDu4OZ6HMDgvEwRrPwuUqt-GyCqgq1A8aQmTN4H6GY6VhYPp~YkQ7u1X7XH7rEO1G184gRLdf7dWn2-AC4YPUqpstGQezUL5mOXwsf916CyIunAcgILidinBVp~vjMWy9SV7VI40ENYQDdmUUNRKDXW2WooAjVfD0JkkMf6jHzbPfPplNjZT-CXF5gXXyGzPVQMbhEZ0HmK7S0YJnzKMjqLGw8lN3eOlGgjJ~oIqhGaiiSzJBOmt5bdgviakqQ-FJWEGavqbn~rbUj9aPew__"
                alt="Logiciels musicaux"
                className="w-full h-40 object-cover rounded-lg mt-4"
              />
              <button className="mt-6 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors duration-200">
                Consulter
              </button>
            </div>

            {/* Service Card 2 */}
            <div className="service-card group">
              <div className="mb-6 p-4 bg-blue-100 rounded-lg w-fit group-hover:bg-blue-200 transition">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Formations</h3>
              <p className="text-gray-600 mb-4">
                Apprenez le piano, l'arrangement et la MAO avec nos formations pratiques et personnalisées.
              </p>
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Kg74las5iRWAc3mL4LN1UJ/sandbox/cOmqy1Fpjgncb2ZK1kMdVn-img-3_1770981036000_na1fn_c2VydmljZS10cmFpbmluZw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvS2c3NGxhczVpUldBYzNtTDRMTjFVSi9zYW5kYm94L2NPbXF5MUZwamduY2IyWksxa01kVm4taW1nLTNfMTc3MDk4MTAzNjAwMF9uYTFmbl9jMlZ5ZG1salpTMTBjbUZwYm1sdVp3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=f6x9ZJzUJ6ev8-MqorNgzFtX6xi8AD0AON0W1pMH3wXjMOBBnfCvrAIBOl2RhNkHbPId5G3Q66rjFhI4w4f9zF2NT1uoxpnPVG-cwIcpU-SiWFizJJOIsPEz1MscAhJ1FWj0M4gKmIkDZvY93OrcpysB3MlWkzJv5HqgVek1SRIA1tST3E6i9PDEF~q2ayUp3GIIHx3xQ2q2xHjabH6XTSPmSKHYpqVyu74l7ja1YQR1IPTVrchaDdXmylwd4~nL-h2oov8rsz5waYcOyU4A9sdxGfPu0b5FXThzRoaGHjXE0HpN9z99df~ED~YLsynMNrnaq48gOi-NRPChAvP4og__"
                alt="Formation musicale"
                className="w-full h-40 object-cover rounded-lg mt-4"
              />
              <button className="mt-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200">
                Je suis intéressé
              </button>
            </div>

            {/* Service Card 3 */}
            <div className="service-card group">
              <div className="mb-6 p-4 bg-purple-100 rounded-lg w-fit group-hover:bg-purple-200 transition">
                <Headphones className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Location de sonorisation</h3>
              <p className="text-gray-600 mb-4">
                Louez des équipements audio professionnels et du matériel de sonorisation pour vos événements, concerts et productions musicales.
              </p>
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Kg74las5iRWAc3mL4LN1UJ/sandbox/cOmqy1Fpjgncb2ZK1kMdVn-img-4_1770981028000_na1fn_c2VydmljZS1ob2x5LWtleXM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvS2c3NGxhczVpUldBYzNtTDRMTjFVSi9zYW5kYm94L2NPbXF5MUZwamduY2IyWksxa01kVm4taW1nLTRfMTc3MDk4MTAyODAwMF9uYTFmbl9jMlZ5ZG1salpTMW9iMng1TFd0bGVYTS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qEBZyaRi32zQkHHecv-Qhxs~syjnYEBt1jDIPCihF0JDtZF3swbJox230vehi5emHmmlpOEnbsKrygKajPQWEEuNirVi4AdTtaE9z3xuBTnm6oB6znT07~XCqu3Lz3BfSI5KdwDMb2d2-UP5RQM0oA8UmQvEJr9v~GprESa3uM9olLiQIPZlVLOJrp8UeS1zuAEflwp~iR-~oD1D1pp4ACIjpqKrLQ5VLVZCkppDn9cf~yZfhQTbQpv82yCPQWd7NQgp734ADMcToumaA6r39CU~7TGGyvdf~OrC44h4T3ureqT8k39Nsce~cACjGX0TtNHznGE7-fBqZRB~lCNZBA__"
                alt="Location de sonorisation"
                className="w-full h-40 object-cover rounded-lg mt-4"
              />
              <button className="mt-6 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors duration-200">
                Réserver une date
              </button>
            </div>

            {/* Service Card 4 */}
            <div className="service-card group">
              <div className="mb-6 p-4 bg-green-100 rounded-lg w-fit group-hover:bg-green-200 transition">
                <Music className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Conseil Home Studio</h3>
              <p className="text-gray-600 mb-4">
                Expertise personnalisée pour configurer votre espace de création idéal, du débutant à l'avancé.
              </p>
              <div className="w-full h-40 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg mt-4 flex items-center justify-center">
                <span className="text-green-600 font-semibold">Studio Setup</span>
              </div>
              <button className="mt-6 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors duration-200">
                Réserver votre appel gratuit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container">
          <h2 className="section-title">Preuve Sociale</h2>
          <p className="section-subtitle">
            Ce que nos clients disent de nous
          </p>

          {/* Carousel */}
          <div className="relative max-w-2xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 min-h-64 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentTestimonialIndex].rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic text-lg">"{testimonials[currentTestimonialIndex].comment}"</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">{testimonials[currentTestimonialIndex].name}</p>
                <p className="text-sm text-gray-600">{testimonials[currentTestimonialIndex].role}</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors duration-200"
              aria-label="Avis précédent"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors duration-200"
              aria-label="Avis suivant"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonialIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                    index === currentTestimonialIndex ? "bg-red-500" : "bg-gray-300"
                  }`}
                  aria-label={`Aller à l'avis ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-2xl font-bold text-gray-900">
              Plus de <span className="text-red-500">1 300</span> musiciens nous font confiance
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <h2 className="section-title">Nous Contacter</h2>
          <p className="section-subtitle">
            Des questions ? Nous sommes là pour vous aider
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="p-4 bg-red-100 rounded-lg h-fit">
                  <Phone className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Téléphone</h3>
                  <p className="text-gray-600">+261 34 78 632 61</p>
                  <p className="text-sm text-gray-500">Mobile & WhatsApp</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-4 bg-blue-100 rounded-lg h-fit">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Localisation</h3>
                  <p className="text-gray-600">Antananarivo, Madagascar</p>
                  <p className="text-sm text-gray-500">101, Rue Principale</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="p-4 bg-purple-100 rounded-lg h-fit">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600">contact@sonixtech.mg</p>
                  <p className="text-sm text-gray-500">Réponse rapide garantie</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleFormSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                  placeholder="Votre message..."
                ></textarea>
              </div>

              <button type="submit" className="btn-primary w-full">
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Music className="w-6 h-6 text-red-500" />
                <span className="text-xl font-bold">Sonix Tech</span>
              </div>
              <p className="text-gray-400">La technologie au service de ton art.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-red-500 transition">Logiciels & VST</a></li>
                <li><a href="#services" className="hover:text-red-500 transition">Formations</a></li>
                <li><a href="#services" className="hover:text-red-500 transition">Holy Keys</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-red-500 transition">À propos</a></li>
                <li><a href="#contact" className="hover:text-red-500 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suivez-nous</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="https://facebook.com/profile.php?id=61575145599818" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition">Facebook</a></li>
                <li><a href="https://web.facebook.com/jonah.rh.7" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition">Profil</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Sonix Tech MDG. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
