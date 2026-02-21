import { Search, FileText, Lightbulb, BarChart3, Clock, Shield, ArrowRight } from 'lucide-react';

function Solutions() {
  const solutions = [
    {
      icon: Search,
      title: 'Pesquisas Automatizadas',
      description:
        'Sistema inteligente de coleta e análise de preços públicos em tempo real. Acesse milhares de licitações e contratos para fundamentar suas decisões com dados precisos e atualizados.',
    },
    {
      icon: FileText,
      title: 'Relatórios Analíticos',
      description:
        'Relatórios completos com estatísticas detalhadas: média, mediana, desvio padrão e menor preço. Visualize tendências de mercado e tome decisões baseadas em evidências concretas.',
    },
    {
      icon: Lightbulb,
      title: 'Suporte em Justificativas Técnicas',
      description:
        'Fundamentação técnica e jurídica para seus processos de contratação. Documentação completa que atende aos requisitos do Estudo Técnico Preliminar e da Nova Lei de Licitações.',
    },
  ];

  const features = [
    {
      icon: BarChart3,
      title: 'Análise em Tempo Real',
      description: 'Dados atualizados constantemente de milhares de fontes oficiais'
    },
    {
      icon: Clock,
      title: 'Agilidade Comprovada',
      description: 'Reduza semanas de trabalho para apenas minutos'
    },
    {
      icon: Shield,
      title: 'Conformidade Total',
      description: 'Alinhado com a Lei 14.133/21 e todas as normas vigentes'
    }
  ];

  return (
    <section id="solucoes" className="py-12 md:py-24 bg-gradient-to-br from-blue-50/30 via-white to-blue-50/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-sm border border-[#00397b]/10 mb-6">
            <div className="w-2 h-2 bg-[#00853c] rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-[#00397b]">Nossas Soluções</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold text-[#00397b] mb-6 leading-tight">
            Inteligência de Dados para o Setor Público
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Soluções completas que transformam a forma como você realiza pesquisas de preços, garantindo agilidade, precisão e total conformidade legal.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-3xl p-10 border border-gray-100 hover:border-[#00853c]/30 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                <div className="bg-gradient-to-br from-[#00397b] to-[#00853c] rounded-2xl w-20 h-20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#00397b] mb-4 leading-tight">
                  {solution.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {solution.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-[#00853c]/10 rounded-xl p-3 flex-shrink-0">
                    <Icon className="w-6 h-6 text-[#00853c]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#00397b] mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href="https://wa.me/5531989490106?text=Olá!%20Gostaria%20de%20solicitar%20uma%20demonstração%20da%20plataforma%20GOVPREÇOS%20para%20conhecer%20as%20soluções%20de%20inteligência%20de%20dados."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#00853c] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#006d30] transition-all duration-300 hover:shadow-2xl hover:scale-105"
          >
            <span>Solicitar Demonstração</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Solutions;
