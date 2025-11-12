"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, Utensils, Dumbbell, TrendingUp, Clock, CheckCircle, Crown, Star, Zap } from "lucide-react"

export default function EngordaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Plano Ganho de Peso</h1>
            <div></div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
              <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=300&fit=crop&crop=center" 
                alt="Alimentação saudável para ganhar peso"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/80 to-cyan-500/80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <TrendingUp className="w-12 h-12 mx-auto mb-4" />
                  <h2 className="text-4xl font-bold mb-2">Ganho Saudável</h2>
                  <p className="text-xl">Aumente seu peso de forma equilibrada e nutritiva</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Plans */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center mb-12">Escolha Seu Plano</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Plano Básico */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-200">
                <div className="bg-gradient-to-r from-gray-500 to-gray-600 text-white p-6 text-center">
                  <Star className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-2xl font-bold">Básico</h4>
                  <p className="text-gray-200">Plano gratuito</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold">€ 0</span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Plano alimentar básico</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Treinos de força</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Acompanhamento mensal</span>
                    </li>
                    <li className="flex items-center text-gray-400">
                      <span className="w-5 h-5 mr-3">✗</span>
                      <span className="text-sm">Receitas hipercalóricas</span>
                    </li>
                    <li className="flex items-center text-gray-400">
                      <span className="w-5 h-5 mr-3">✗</span>
                      <span className="text-sm">Suplementação orientada</span>
                    </li>
                  </ul>
                  <button className="w-full bg-gray-500 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                    Começar Grátis
                  </button>
                </div>
              </div>

              {/* Plano Premium */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-blue-500 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MAIS POPULAR
                  </span>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 text-center">
                  <Crown className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-2xl font-bold">Premium</h4>
                  <p className="text-blue-100">Ganho acelerado</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold">€ 49</span>
                    <span className="text-gray-600">/mês</span>
                    <p className="text-sm text-gray-500">ou € 129 trimestral</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Plano hipercalórico personalizado</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Treinos de hipertrofia</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">60+ receitas para ganhar peso</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Suplementação orientada</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">App de controle de peso</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Comunidade exclusiva</span>
                    </li>
                  </ul>
                  <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:scale-105">
                    Começar Agora
                  </button>
                </div>
              </div>

              {/* Plano VIP */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-yellow-400">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-6 text-center">
                  <Zap className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-2xl font-bold">VIP</h4>
                  <p className="text-yellow-100">Transformação garantida</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold">€ 99</span>
                    <span className="text-gray-600">/mês</span>
                    <p className="text-sm text-gray-500">ou € 259 trimestral</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Tudo do Premium +</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Consulta nutricional mensal</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Personal trainer online</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Suplementos inclusos</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Garantia de 10kg em 90 dias</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Suporte prioritário 24/7</span>
                    </li>
                  </ul>
                  <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all transform hover:scale-105">
                    Quero o VIP
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Plans */}
          <div className="space-y-12">
            {/* Mês 1 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 1 - Fundação</h3>
                    <p className="text-blue-100">Estabelecendo superávit calórico saudável</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-blue-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Café da Manhã</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• 3 ovos inteiros mexidos</li>
                          <li>• 2 fatias de pão integral</li>
                          <li>• 1 banana com aveia</li>
                          <li>• 1 copo de leite integral</li>
                          <li>• 1 colher de mel</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Almoço</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• 200g carne vermelha magra</li>
                          <li>• 1 xícara de arroz integral</li>
                          <li>• 1/2 xícara de feijão</li>
                          <li>• Salada com azeite</li>
                          <li>• 1 batata média assada</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Jantar</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• 180g salmão grelhado</li>
                          <li>• Macarrão integral (100g)</li>
                          <li>• Legumes refogados</li>
                          <li>• Suco natural de frutas</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Lanches</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Mix de castanhas (30g)</li>
                          <li>• Vitamina de frutas</li>
                          <li>• Iogurte grego com granola</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-blue-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Musculação (4x semana)</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Agachamento: 4x8-10</li>
                          <li>• Supino: 4x8-10</li>
                          <li>• Remada: 4x8-10</li>
                          <li>• Desenvolvimento: 4x8-10</li>
                          <li>• Rosca bíceps: 3x10-12</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Cardio Leve</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Caminhada: 20 min (2x semana)</li>
                          <li>• Intensidade baixa</li>
                          <li>• Foco na recuperação</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <TrendingUp className="w-6 h-6 text-blue-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Ganhar 2-3kg</li>
                          <li>• Aumentar apetite</li>
                          <li>• Criar rotina alimentar</li>
                          <li>• Fortalecer músculos</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Resultados Esperados</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Mais energia</li>
                          <li>• Melhor digestão</li>
                          <li>• Força aumentada</li>
                          <li>• Autoestima elevada</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mês 2 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 2 - Desenvolvimento</h3>
                    <p className="text-cyan-100">Otimizando ganhos e aumentando massa</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-cyan-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-cyan-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-cyan-800 mb-2">Refeições Principais</h5>
                        <ul className="text-sm text-cyan-700 space-y-1">
                          <li>• Aumento de 300 calorias</li>
                          <li>• Mais proteínas (2g/kg peso)</li>
                          <li>• Carboidratos complexos</li>
                          <li>• Gorduras saudáveis</li>
                        </ul>
                      </div>
                      <div className="bg-cyan-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-cyan-800 mb-2">Suplementação</h5>
                        <ul className="text-sm text-cyan-700 space-y-1">
                          <li>• Whey protein pós-treino</li>
                          <li>• Creatina 5g/dia</li>
                          <li>• Multivitamínico</li>
                          <li>• Ômega 3</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-cyan-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-cyan-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-cyan-800 mb-2">Treino ABC (5x semana)</h5>
                        <ul className="text-sm text-cyan-700 space-y-1">
                          <li>• A: Peito, ombro, tríceps</li>
                          <li>• B: Costas, bíceps</li>
                          <li>• C: Pernas, glúteos</li>
                          <li>• Séries: 4x6-8 (força)</li>
                          <li>• Descanso: 2-3 min</li>
                        </ul>
                      </div>
                      <div className="bg-cyan-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-cyan-800 mb-2">Progressão</h5>
                        <ul className="text-sm text-cyan-700 space-y-1">
                          <li>• Aumento de carga semanal</li>
                          <li>• Exercícios compostos</li>
                          <li>• Técnica perfeita</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <TrendingUp className="w-6 h-6 text-cyan-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-cyan-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-cyan-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-cyan-700 space-y-1">
                          <li>• Ganhar 3-4kg</li>
                          <li>• Aumentar força 15%</li>
                          <li>• Melhorar composição</li>
                          <li>• Otimizar recuperação</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Resultados Esperados</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Músculos definidos</li>
                          <li>• Força significativa</li>
                          <li>• Melhor postura</li>
                          <li>• Confiança elevada</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mês 3 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 3 - Maximização</h3>
                    <p className="text-blue-100">Refinando resultados e mantendo ganhos</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-blue-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Plano Avançado</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Ciclagem de carboidratos</li>
                          <li>• Timing nutricional</li>
                          <li>• Refeições estratégicas</li>
                          <li>• Hidratação otimizada</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Receitas Especiais</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Smoothie hipercalórico</li>
                          <li>• Panqueca proteica</li>
                          <li>• Massa com frango</li>
                          <li>• Snacks nutritivos</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-blue-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Periodização</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Semana 1-2: Força</li>
                          <li>• Semana 3-4: Hipertrofia</li>
                          <li>• Técnicas avançadas</li>
                          <li>• Drop sets, supersets</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Especialização</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Foco em pontos fracos</li>
                          <li>• Exercícios específicos</li>
                          <li>• Volume personalizado</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <TrendingUp className="w-6 h-6 text-blue-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Ganhar 2-3kg qualidade</li>
                          <li>• Definir músculos</li>
                          <li>• Manter metabolismo</li>
                          <li>• Estabilizar peso</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Transformação Final</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• 8-12kg ganhos</li>
                          <li>• Físico atlético</li>
                          <li>• Saúde otimizada</li>
                          <li>• Lifestyle saudável</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Stories */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-center mb-8">Transformações Reais</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" 
                  alt="Transformação Carlos"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-semibold mb-2">Carlos, 25 anos</h4>
                <p className="text-gray-600 text-sm">"Ganhei 12kg de massa magra em 3 meses. O plano é incrível!"</p>
                <div className="flex justify-center mt-2">
                  {[1,2,3,4,5].map(i => (
                    <CheckCircle key={i} className="w-4 h-4 text-green-500" />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face" 
                  alt="Transformação Ana"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-semibold mb-2">Ana, 29 anos</h4>
                <p className="text-gray-600 text-sm">"Finalmente consegui ganhar peso de forma saudável. Recomendo!"</p>
                <div className="flex justify-center mt-2">
                  {[1,2,3,4,5].map(i => (
                    <CheckCircle key={i} className="w-4 h-4 text-green-500" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}