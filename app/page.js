'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Star, Download, Book, Video, CheckCircle, Clock, Users, Sparkles, Infinity } from 'lucide-react'

export default function LandingPage() {
  const [selectedPackage, setSelectedPackage] = useState(null)
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const packages = [
    {
      id: 'essential',
      name: 'Essential',
      price: 19,
      description: 'Acceso inmediato al libro digital',
      features: [
        'Libro digital ILIMITADA en PDF',
        'Acceso inmediato tras la compra',
        '7 hábitos de abundancia detallados',
        'Ejercicios prácticos incluidos'
      ],
      popular: false,
      icon: <Download className="h-6 w-6" />
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 39,
      description: 'Digital + Libro físico en preventa',
      features: [
        'Todo lo incluido en Essential',
        'Libro físico en preventa (edición limitada)',
        'Envío gratuito a domicilio',
        'Dedicatoria personalizada del autor',
        'Marcapáginas exclusivo'
      ],
      popular: true,
      icon: <Book className="h-6 w-6" />
    },
    {
      id: 'vip',
      name: 'VIP Experience',
      price: 99,
      description: 'La experiencia completa + sesión personal',
      features: [
        'Todo lo incluido en Premium',
        'Sesión personal de 60 minutos con Verónica',
        'Acceso a material exclusivo adicional',
        'Invitación a webinar privado',
        'Certificado de participación personalizado'
      ],
      popular: false,
      icon: <Video className="h-6 w-6" />
    }
  ]

  const testimonials = [
    {
      name: "María González",
      role: "Empresaria",
      content: "ILIMITADA cambió mi perspectiva sobre lo que es posible. Los hábitos de abundancia realmente funcionan.",
      rating: 5
    },
    {
      name: "Carlos Mendoza",
      role: "Coach de Vida",
      content: "Un libro transformacional que uso con mis propios clientes. Verónica tiene un don especial.",
      rating: 5
    },
    {
      name: "Ana Rodríguez",
      role: "Terapeuta",
      content: "Cada página está llena de sabiduría práctica. Es más que un libro, es una guía espiritual.",
      rating: 5
    }
  ]

  const handlePurchase = async (packageId) => {
    if (!email) {
      alert('Por favor ingresa tu email')
      return
    }

    setIsLoading(true)
    
    // Mock payment simulation
    setTimeout(() => {
      alert(`¡Compra exitosa! Recibirás un email de confirmación en ${email} para el paquete ${packages.find(p => p.id === packageId)?.name}`)
      setIsLoading(false)
      setEmail('')
      setSelectedPackage(null)
    }, 2000)
  }

  return (
    <div className="min-h-screen text-white">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1656075027874-35a37a27732b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxjb3NtaWMlMjBlbmVyZ3l8ZW58MHx8fGJsdWV8MTc1ODgzMDkyNnww&ixlib=rb-4.1.0&q=85')`
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <Badge className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                <Clock className="mr-2 h-4 w-4" />
                Preventa Limitada - Solo 500 Copias
              </Badge>
              
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-golden-400 via-golden-300 to-golden-500 bg-clip-text text-transparent">
                ILIMITADA
              </h1>
              
              <p className="text-xl lg:text-2xl mb-4 text-gray-300">
                7 Hábitos de Abundancia para Manifestar tu Grandeza
              </p>
              
              <p className="text-lg mb-8 text-gray-400 max-w-lg mx-auto lg:mx-0">
                Por <span className="text-golden-300 font-semibold">Verónica Pacer</span>
              </p>
              
              <div className="flex items-center justify-center lg:justify-start mb-8">
                <div className="flex text-golden-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-gray-300">4.9/5 (127 reseñas)</span>
              </div>
              
              <Button 
                onClick={() => document.getElementById('packages').scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6 rounded-full"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Comenzar Mi Transformación
              </Button>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg blur-2xl opacity-30 scale-110"></div>
                <div 
                  className="relative w-80 h-96 bg-cover bg-center rounded-lg shadow-2xl border-4 border-golden-300"
                  style={{
                    backgroundImage: `linear-gradient(135deg, #1e1b4b 0%, #581c87 50%, #be185d 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fbbf24',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    padding: '2rem'
                  }}
                >
                  ILIMITADA<br/>
                  <span style={{fontSize: '1rem', opacity: 0.8}}>Verónica Pacer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Un Viaje de Transformación Espiritual
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              ILIMITADA no es solo un libro, es un portal hacia tu poder interior. Descubre los secretos milenarios 
              que te permitirán manifestar abundancia en todas las áreas de tu vida.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Infinity className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Potencial Ilimitado</h3>
                <p className="text-gray-400">Descubre la verdadera magnitud de tu poder interior</p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Manifestación Consciente</h3>
                <p className="text-gray-400">Aprende a crear tu realidad desde la abundancia</p>
              </div>
              
              <div className="text-center">
                <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Transformación Real</h3>
                <p className="text-gray-400">Experimenta cambios profundos y duraderos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section 
        id="packages"
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1602503798957-4191fc05a46c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxjb3NtaWMlMjBlbmVyZ3l8ZW58MHx8fGJsdWV8MTc1ODgzMDkyNnww&ixlib=rb-4.1.0&q=85')`
        }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-golden-400 to-golden-300 bg-clip-text text-transparent">
              Elige Tu Camino de Transformación
            </h2>
            <p className="text-xl text-gray-300">Cada paquete está diseñado para diferentes niveles de compromiso</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg) => (
              <Card 
                key={pkg.id}
                className={`relative overflow-hidden transition-all duration-300 hover:scale-105 ${
                  pkg.popular 
                    ? 'border-2 border-gradient-to-r from-purple-500 to-pink-500 bg-gradient-to-br from-slate-800 to-slate-900' 
                    : 'bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700'
                } ${selectedPackage === pkg.id ? 'ring-2 ring-purple-500' : ''}`}
              >
                {pkg.popular && (
                  <Badge className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                    Más Popular
                  </Badge>
                )}
                
                <CardHeader className="pb-4">
                  <div className="flex items-center mb-2">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-10 h-10 rounded-lg flex items-center justify-center mr-3">
                      {pkg.icon}
                    </div>
                    <CardTitle className="text-2xl text-white">{pkg.name}</CardTitle>
                  </div>
                  
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-golden-300">${pkg.price}</span>
                    <span className="text-gray-400 ml-1">USD</span>
                  </div>
                  
                  <CardDescription className="text-gray-300 text-base">
                    {pkg.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pb-6">
                  <ul className="space-y-3">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className="pt-0">
                  <div className="w-full space-y-3">
                    <input
                      type="email"
                      placeholder="tu@email.com"
                      value={selectedPackage === pkg.id ? email : ''}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        setSelectedPackage(pkg.id)
                      }}
                      className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                    />
                    
                    <Button 
                      onClick={() => handlePurchase(pkg.id)}
                      disabled={isLoading || (selectedPackage === pkg.id && !email)}
                      className={`w-full py-3 rounded-lg font-semibold transition-all ${
                        pkg.popular
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                          : 'bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800'
                      }`}
                    >
                      {isLoading && selectedPackage === pkg.id ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Procesando...
                        </div>
                      ) : (
                        `Obtener ${pkg.name}`
                      )}
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Author Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-purple-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 scale-110"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1610978710007-758ad97bb3e7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxzcGlyaXR1YWwlMjBtZWRpdGF0aW9ufGVufDB8fHxibHVlfDE3NTg4MzA5MjB8MA&ixlib=rb-4.1.0&q=85"
                    alt="Verónica Pacer"
                    className="relative w-64 h-64 object-cover rounded-full mx-auto border-4 border-golden-300"
                  />
                </div>
              </div>
              
              <div className="lg:w-2/3 text-center lg:text-left">
                <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-golden-400 to-golden-300 bg-clip-text text-transparent">
                  Verónica Pacer
                </h2>
                
                <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                  Autora bestseller, coach espiritual y mentora de transformación personal con más de 15 años 
                  de experiencia ayudando a miles de personas a descubrir su potencial ilimitado.
                </p>
                
                <p className="text-lg text-gray-400 mb-8">
                  "Mi misión es despertar la conciencia de abundancia que ya existe dentro de ti. ILIMITADA 
                  es el resultado de años de investigación espiritual y trabajo con personas que han logrado 
                  transformaciones extraordinarias."
                </p>
                
                <div className="flex items-center justify-center lg:justify-start space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-golden-300">15+</div>
                    <div className="text-gray-400">Años de Experiencia</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-golden-300">10K+</div>
                    <div className="text-gray-400">Vidas Transformadas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-golden-300">3</div>
                    <div className="text-gray-400">Libros Bestseller</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Lo Que Dicen Nuestros Lectores
            </h2>
            <p className="text-xl text-gray-300">Transformaciones reales de personas reales</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-golden-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                  
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-golden-400 to-golden-300 bg-clip-text text-transparent">
            ILIMITADA
          </h3>
          
          <p className="text-gray-400 mb-6">
            Tu transformación comienza ahora. El momento es perfecto.
          </p>
          
          <Separator className="my-6 bg-slate-700" />
          
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <div>© 2024 Verónica Pacer. Todos los derechos reservados.</div>
            <div className="mt-4 md:mt-0">
              <span className="mx-2">•</span>
              <a href="#" className="hover:text-purple-400">Términos</a>
              <span className="mx-2">•</span>
              <a href="#" className="hover:text-purple-400">Privacidad</a>
              <span className="mx-2">•</span>
              <a href="#" className="hover:text-purple-400">Contacto</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}