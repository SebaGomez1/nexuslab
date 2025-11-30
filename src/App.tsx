import { MessageCircle, Smartphone, TrendingUp, Clock, Check, Star, Zap, AlertCircle } from 'lucide-react';

function App() {
  const whatsappNumber = '59892377052';
  const handleWhatsAppClick = (plan?: string) => {
    const message = plan
      ? `Hola! Estoy interesado en la ${plan} para crear mi app web.`
      : 'Hola! Quiero más información sobre sus servicios de desarrollo de apps.';
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const plans = [
    {
      name: 'Opción 1',
      title: 'Sin Inversión Inicial',
      price: 'GRATIS',
      commission: '40% de ventas para nosotros',
      time: '6 a 8 días',
      features: [
        'App totalmente gratis',
        '40% de ventas para nosotros',
        'Estadísticas visibles para ambas partes',
        'Actualizaciones futuras gratis',
      ],
      requirements: [
        'Su empresa ya debe tener una cartera de clientes avanzada',
        'Su empresa debe hacerse cargo de las publicidades pagas para hacer conocer la app una vez que se la entreguemos',
      ],
      highlight: false,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Opción 2',
      title: 'Plan Intermedio',
      price: '$20,000',
      priceUSD: '$500 USD',
      subtitle: 'Pago inicial',
      commission: '20% de ventas para nosotros',
      time: '4 a 6 días',
      features: [
        'Pago inicial de $20,000 UYU',
        '20% de ventas para nosotros',
        'Actualizaciones futuras gratis',
        'Creación más rápida',
      ],
      requirements: [
        'Su empresa debe hacerse cargo de las publicidades pagas para hacer conocer la app una vez que se la entreguemos'
      ],
      highlight: false,
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      name: 'Opción 3',
      title: 'Plan Premium',
      price: '$50,000',
      priceUSD: '$1,250 USD',
      subtitle: 'Pago único',
      commission: '0% - Todo es tuyo',
      time: '2 a 4 días',
      features: [
        'Pago único de $50,000 UYU ($1,250 USD)',
        '100% de ganancias para ti',
        'Creación super rápida',
        'Actualizaciones: $4,000 UYU ($100 USD) c/u',
      ],
      highlight: true,
      recommended: true,
      color: 'from-emerald-500 to-emerald-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6IiBzdHJva2U9IiMyMjIiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="relative">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl shadow-2xl mb-6 transform hover:rotate-6 transition-transform duration-300">
              <span className="text-3xl font-bold text-white">NL</span>
            </div>
            <div className="mb-8">
              <p className="text-cyan-400 text-base md:text-lg font-bold mb-2 tracking-wide">
                Laboratorio de Conexiones
              </p>
              <p className="text-slate-300 text-sm md:text-base font-light italic">
                El punto donde las ideas se transforman en aplicaciones reales.
              </p>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Crea una app web para tu empresa
            </h1>
            <p className="text-2xl md:text-3xl text-cyan-400 font-semibold mb-4">
              Incrementa tu ganancia en un 100% más
            </p>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Creamos aplicaciones web en tiempo récord con tarifas accesibles.
              Trabajamos con empresas de distintas ciudades al rededor de todo Uruguay.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="bg-cyan-500/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Desarrollo Rápido</h3>
              <p className="text-slate-300">Entregas entre 2 a 8 días según el plan elegido</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="bg-emerald-500/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Aumenta tus Ventas</h3>
              <p className="text-slate-300">Incrementa hasta 100% más tus ganancias</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300">
              <div className="bg-blue-500/20 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Apps Profesionales</h3>
              <p className="text-slate-300">Diseño moderno y funcionalidad completa</p>
            </div>
          </div>

          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">Elige tu Plan Ideal</h2>
            <p className="text-xl text-slate-300">Planes flexibles adaptados a tus necesidades</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 ${
                  plan.highlight ? 'ring-4 ring-emerald-400' : ''
                }`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2 text-sm font-bold flex items-center gap-1 rounded-bl-2xl">
                    <Star className="w-4 h-4 fill-current" />
                    RECOMENDADO
                  </div>
                )}

                <div className={`bg-gradient-to-r ${plan.color} p-8 text-white`}>
                  <h3 className="text-sm font-semibold uppercase tracking-wide opacity-90 mb-2">
                    {plan.name}
                  </h3>
                  <h4 className="text-2xl font-bold mb-4">{plan.title}</h4>
                  <div className="mb-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    {plan.priceUSD && (
                      <p className="text-lg opacity-90 mt-2 font-semibold">{plan.priceUSD}</p>
                    )}
                    {plan.subtitle && <p className="text-sm opacity-90 mt-1">{plan.subtitle}</p>}
                  </div>
                  <p className="text-sm font-semibold bg-white/20 rounded-lg px-3 py-2 inline-block">
                    {plan.commission}
                  </p>
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 mb-6 bg-slate-50 rounded-lg p-3">
                    <Clock className="w-5 h-5 text-cyan-600" />
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Tiempo de creación</p>
                      <p className="text-sm font-bold text-slate-800">{plan.time}</p>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="bg-emerald-100 rounded-full p-1 mt-0.5">
                          <Check className="w-4 h-4 text-emerald-600" />
                        </div>
                        <span className="text-slate-700 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.requirements && (
                    <div className="mb-6 bg-amber-50 border-l-4 border-amber-500 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-amber-900 mb-2 uppercase tracking-wide">Requisitos:</p>
                          <ul className="space-y-2">
                            {plan.requirements.map((req: string, idx: number) => (
                              <li key={idx} className="text-sm text-amber-900 flex items-start gap-2">
                                <span className="font-bold">{idx + 1}.</span>
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => handleWhatsAppClick(plan.name)}
                    className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl`}
                  >
                    <MessageCircle className="w-5 h-5" />
                    Solicitar {plan.name}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
            <Star className="w-16 h-16 text-white mx-auto mb-4 fill-current" />
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Nuestra Recomendación
            </h3>
            <p className="text-xl text-white/90 mb-6 leading-relaxed">
              Elige la <span className="font-bold">Opción 3</span> y quédate con el <span className="font-bold">100%</span> de lo que te genere tu app web.
              Es la inversión más inteligente para maximizar tus ganancias a largo plazo.
            </p>
            <button
              onClick={() => handleWhatsAppClick('Opción 3')}
              className="bg-white text-emerald-600 hover:bg-slate-50 font-bold py-4 px-8 rounded-xl inline-flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              Comenzar con Opción 3
            </button>
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => handleWhatsAppClick()}
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-5 px-10 rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-green-500/50 transform hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              <div className="text-left">
                <p className="text-sm opacity-90">Contáctanos por WhatsApp</p>
                <p className="text-lg">+598 92 377 052</p>
              </div>
            </button>
          </div>

          <div className="mt-12 text-center text-slate-400 text-sm">
            <p>NexusLab - Innovación & Tecnología</p>
            <p className="mt-2">Desarrollamos apps web para empresas en todo Uruguay</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
