"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, Utensils, Dumbbell, Zap, Clock, CheckCircle, Trophy, Crown, Star } from "lucide-react"

export default function MassaMuscularPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Plano Massa Muscular</h1>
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
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=300&fit=crop&crop=center" 
                alt="Treino para ganhar massa muscular"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/80 to-green-500/80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <Zap className="w-12 h-12 mx-auto mb-4" />
                  <h2 className="text-4xl font-bold mb-2">Hipertrofia Máxima</h2>
                  <p className="text-xl">Desenvolva músculos com treinos científicos</p>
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
                      <span className="text-sm">Treinos básicos de força</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Plano alimentar simples</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Acompanhamento mensal</span>
                    </li>
                    <li className="flex items-center text-gray-400">
                      <span className="w-5 h-5 mr-3">✗</span>
                      <span className="text-sm">Periodização avançada</span>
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
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-emerald-500 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MAIS POPULAR
                  </span>
                </div>
                <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white p-6 text-center">
                  <Crown className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-2xl font-bold">Premium</h4>
                  <p className="text-emerald-100">Hipertrofia acelerada</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold">€ 59</span>
                    <span className="text-gray-600">/mês</span>
                    <p className="text-sm text-gray-500">ou € 159 trimestral</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Periodização científica</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Treinos Push/Pull/Legs</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">70+ receitas anabólicas</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Protocolo de suplementos</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">App de progressão</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Comunidade de atletas</span>
                    </li>
                  </ul>
                  <button className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-green-600 transition-all transform hover:scale-105">
                    Começar Agora
                  </button>
                </div>
              </div>

              {/* Plano VIP */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-yellow-400">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-6 text-center">
                  <Trophy className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-2xl font-bold">VIP</h4>
                  <p className="text-yellow-100">Físico de atleta</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold">€ 119</span>
                    <span className="text-gray-600">/mês</span>
                    <p className="text-sm text-gray-500">ou € 319 trimestral</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Tudo do Premium +</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Personal trainer dedicado</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Avaliação corporal mensal</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Kit de suplementos inclusos</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Garantia de 15kg massa magra</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Acesso vitalício + mentoria</span>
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
              <div className="bg-gradient-to-r from-emerald-500 to-green-500 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 1 - Base Sólida</h3>
                    <p className="text-emerald-100">Construindo fundação muscular e força</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-emerald-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Café da Manhã</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• 4 claras + 2 gemas</li>
                          <li>• 80g aveia com banana</li>
                          <li>• 200ml leite desnatado</li>
                          <li>• 1 colher de pasta de amendoim</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Pré-Treino</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• 1 banana com aveia</li>
                          <li>• Café preto</li>
                          <li>• 5g creatina</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Pós-Treino</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• 40g whey protein</li>
                          <li>• 1 banana</li>
                          <li>• 300ml água</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Almoço/Jantar</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• 200g frango/peixe/carne</li>
                          <li>• 150g arroz/batata doce</li>
                          <li>• Salada com azeite</li>
                          <li>• Legumes variados</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-emerald-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Segunda - Peito/Tríceps</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Supino reto: 4x8-10</li>
                          <li>• Supino inclinado: 4x8-10</li>
                          <li>• Crucifixo: 3x10-12</li>
                          <li>• Tríceps testa: 4x10-12</li>
                          <li>• Tríceps corda: 3x12-15</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Terça - Costas/Bíceps</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Puxada frente: 4x8-10</li>
                          <li>• Remada curvada: 4x8-10</li>
                          <li>• Remada unilateral: 3x10</li>
                          <li>• Rosca direta: 4x10-12</li>
                          <li>• Rosca martelo: 3x12</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Quinta - Pernas</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Agachamento: 4x8-10</li>
                          <li>• Leg press: 4x12-15</li>
                          <li>• Extensora: 3x12-15</li>
                          <li>• Flexora: 3x12-15</li>
                          <li>• Panturrilha: 4x15-20</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Sexta - Ombros</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Desenvolvimento: 4x8-10</li>
                          <li>• Elevação lateral: 4x12-15</li>
                          <li>• Elevação posterior: 3x12-15</li>
                          <li>• Encolhimento: 3x12-15</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Zap className="w-6 h-6 text-emerald-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Ganhar 2-3kg massa</li>
                          <li>• Aumentar força 20%</li>
                          <li>• Aprender técnica</li>
                          <li>• Criar disciplina</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Resultados Esperados</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Músculos mais firmes</li>
                          <li>• Força significativa</li>
                          <li>• Melhor postura</li>
                          <li>• Autoconfiança</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Suplementos</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Whey protein</li>
                          <li>• Creatina 5g/dia</li>
                          <li>• Multivitamínico</li>
                          <li>• BCAA (opcional)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mês 2 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 2 - Intensificação</h3>
                    <p className="text-green-100">Maximizando hipertrofia com volume avançado</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-green-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Protocolo Avançado</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• 2.5g proteína/kg peso</li>
                          <li>• 6-8g carboidrato/kg</li>
                          <li>• 1g gordura/kg peso</li>
                          <li>• 6-7 refeições/dia</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Timing Nutricional</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Pré: carbo + cafeína</li>
                          <li>• Durante: BCAA (treino longo)</li>
                          <li>• Pós: whey + dextrose</li>
                          <li>• Noite: caseína</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-green-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Push/Pull/Legs (6x semana)</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Push: Peito, ombro, tríceps</li>
                          <li>• Pull: Costas, bíceps</li>
                          <li>• Legs: Pernas completas</li>
                          <li>• Volume: 16-20 séries/grupo</li>
                          <li>• Rep range: 8-12</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Técnicas Avançadas</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Drop sets</li>
                          <li>• Supersets</li>
                          <li>• Rest-pause</li>
                          <li>• Negativas controladas</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Zap className="w-6 h-6 text-green-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Ganhar 3-4kg massa</li>
                          <li>• Definição muscular</li>
                          <li>• Força explosiva</li>
                          <li>• Resistência muscular</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Suplementação Pro</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Whey isolado</li>
                          <li>• Creatina + HMB</li>
                          <li>• Pré-treino</li>
                          <li>• Glutamina</li>
                          <li>• ZMA (noite)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mês 3 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-600 to-green-600 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 3 - Especialização</h3>
                    <p className="text-emerald-100">Refinamento e maximização dos resultados</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-emerald-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Periodização Nutricional</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Carb cycling</li>
                          <li>• Refeeds estratégicos</li>
                          <li>• Ajuste calórico</li>
                          <li>• Hidratação otimizada</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Receitas Especiais</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Shake anabólico</li>
                          <li>• Panqueca proteica</li>
                          <li>• Frango temperado</li>
                          <li>• Batata doce recheada</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-emerald-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Especialização Muscular</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Foco em grupos atrasados</li>
                          <li>• Volume personalizado</li>
                          <li>• Exercícios específicos</li>
                          <li>• Intensidade máxima</li>
                        </ul>
                      </div>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Periodização</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Semana 1: Volume</li>
                          <li>• Semana 2: Intensidade</li>
                          <li>• Semana 3: Força</li>
                          <li>• Semana 4: Deload</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Trophy className="w-6 h-6 text-emerald-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-emerald-800 mb-2">Meta Final</h5>
                        <ul className="text-sm text-emerald-700 space-y-1">
                          <li>• Físico atlético</li>
                          <li>• Força máxima</li>
                          <li>• Definição muscular</li>
                          <li>• Lifestyle fitness</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Transformação Total</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• 10-15kg massa magra</li>
                          <li>• Força 2x maior</li>
                          <li>• Corpo esculpido</li>
                          <li>• Confiança máxima</li>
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
            <h3 className="text-2xl font-bold text-center mb-8">Transformações Épicas</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1567013127542-490d757e51cd?w=200&h=200&fit=crop&crop=face" 
                  alt="Transformação Rafael"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-semibold mb-2">Rafael, 26 anos</h4>
                <p className="text-gray-600 text-sm">"Ganhei 18kg de massa pura em 3 meses. Inacreditável!"</p>
                <div className="flex justify-center mt-2">
                  {[1,2,3,4,5].map(i => (
                    <CheckCircle key={i} className="w-4 h-4 text-green-500" />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face" 
                  alt="Transformação Carla"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-semibold mb-2">Carla, 30 anos</h4>
                <p className="text-gray-600 text-sm">"Defini músculos que nem sabia que tinha. Plano perfeito!"</p>
                <div className="flex justify-center mt-2">
                  {[1,2,3,4,5].map(i => (
                    <CheckCircle key={i} className="w-4 h-4 text-green-500" />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face" 
                  alt="Transformação Bruno"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-semibold mb-2">Bruno, 24 anos</h4>
                <p className="text-gray-600 text-sm">"De magro para atlético em 90 dias. Mudou minha vida!"</p>
                <div className="flex justify-center mt-2">
                  {[1,2,3,4,5].map(i => (
                    <CheckCircle key={i} className="w-4 h-4 text-green-500" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bonus Section */}
          <div className="mt-16 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl text-white p-8">
            <div className="text-center">
              <Trophy className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Bônus Exclusivos</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">App de Treino</h4>
                  <p className="text-sm text-emerald-100">Acompanhe seus treinos com cronômetro e progressão automática</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Receitas Fitness</h4>
                  <p className="text-sm text-emerald-100">50+ receitas saborosas para ganhar massa sem enjoar</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Suporte 24/7</h4>
                  <p className="text-sm text-emerald-100">Tire dúvidas com nutricionistas e personal trainers</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Comunidade VIP</h4>
                  <p className="text-sm text-emerald-100">Grupo exclusivo para trocar experiências e motivação</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}