"use client"

import Link from "next/link"
import { ArrowLeft, Calendar, Utensils, Dumbbell, Target, Clock, CheckCircle, Crown, Star, Zap } from "lucide-react"

export default function EmagrecerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Plano Emagrecimento</h1>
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
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=300&fit=crop&crop=center" 
                alt="Transformação de emagrecimento"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/80 to-pink-500/80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <Target className="w-12 h-12 mx-auto mb-4" />
                  <h2 className="text-4xl font-bold mb-2">Transformação Completa</h2>
                  <p className="text-xl">Perca peso de forma saudável e duradoura</p>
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
                      <span className="text-sm">Treinos simples</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Acompanhamento mensal</span>
                    </li>
                    <li className="flex items-center text-gray-400">
                      <span className="w-5 h-5 mr-3">✗</span>
                      <span className="text-sm">Receitas personalizadas</span>
                    </li>
                    <li className="flex items-center text-gray-400">
                      <span className="w-5 h-5 mr-3">✗</span>
                      <span className="text-sm">Suporte nutricional</span>
                    </li>
                  </ul>
                  <button className="w-full bg-gray-500 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                    Começar Grátis
                  </button>
                </div>
              </div>

              {/* Plano Premium */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-red-500 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    MAIS POPULAR
                  </span>
                </div>
                <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 text-center">
                  <Crown className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-2xl font-bold">Premium</h4>
                  <p className="text-red-100">Transformação acelerada</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold lasy-highlight">€ 39</span>
                    <span className="text-gray-600">/mês</span>
                    <p className="text-sm text-gray-500">ou € 99 trimestral</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Plano alimentar personalizado</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Treinos HIIT avançados</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">50+ receitas exclusivas</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Suporte nutricional 24/7</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">App de acompanhamento</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Grupo VIP no WhatsApp</span>
                    </li>
                  </ul>
                  <button className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-red-600 hover:to-pink-600 transition-all transform hover:scale-105">
                    Começar Agora
                  </button>
                </div>
              </div>

              {/* Plano VIP */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-yellow-400">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white p-6 text-center">
                  <Zap className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="text-2xl font-bold">VIP</h4>
                  <p className="text-yellow-100">Resultados garantidos</p>
                </div>
                <div className="p-6">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold">€ 79</span>
                    <span className="text-gray-600">/mês</span>
                    <p className="text-sm text-gray-500">ou € 199 trimestral</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Tudo do Premium +</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Consulta individual mensal</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Plano 100% personalizado</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Suplementação orientada</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Garantia de resultados</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span className="text-sm">Acesso vitalício</span>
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
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 1 - Adaptação</h3>
                    <p className="text-red-100">Criando novos hábitos e iniciando a jornada</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-red-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Café da Manhã</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• 2 ovos mexidos</li>
                          <li>• 1 fatia de pão integral</li>
                          <li>• 1 xícara de chá verde</li>
                          <li>• 1 fruta (maçã ou pera)</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Almoço</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• 150g peito de frango grelhado</li>
                          <li>• Salada verde à vontade</li>
                          <li>• 3 col. sopa de arroz integral</li>
                          <li>• 2 col. sopa de feijão</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Jantar</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• 120g peixe assado</li>
                          <li>• Legumes refogados</li>
                          <li>• 2 col. sopa de quinoa</li>
                          <li>• Chá de camomila</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-red-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Segunda/Quarta/Sexta</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Caminhada: 30 min</li>
                          <li>• Agachamentos: 3x12</li>
                          <li>• Flexões: 3x8</li>
                          <li>• Prancha: 3x30s</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Terça/Quinta</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Cardio leve: 25 min</li>
                          <li>• Alongamento: 15 min</li>
                          <li>• Exercícios funcionais</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Target className="w-6 h-6 text-red-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Perder 2-3kg</li>
                          <li>• Criar rotina de exercícios</li>
                          <li>• Beber 2L de água/dia</li>
                          <li>• Dormir 7-8h por noite</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Resultados Esperados</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Mais disposição</li>
                          <li>• Melhor digestão</li>
                          <li>• Redução de medidas</li>
                          <li>• Hábitos saudáveis</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mês 2 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-pink-500 to-red-600 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 2 - Intensificação</h3>
                    <p className="text-pink-100">Aumentando a intensidade e refinando a dieta</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-pink-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-pink-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-pink-800 mb-2">Café da Manhã</h5>
                        <ul className="text-sm text-pink-700 space-y-1">
                          <li>• Omelete com 3 claras + 1 gema</li>
                          <li>• Aveia com frutas vermelhas</li>
                          <li>• Chá verde com limão</li>
                          <li>• 10 amêndoas</li>
                        </ul>
                      </div>
                      <div className="bg-pink-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-pink-800 mb-2">Almoço</h5>
                        <ul className="text-sm text-pink-700 space-y-1">
                          <li>• 180g salmão grelhado</li>
                          <li>• Salada colorida com azeite</li>
                          <li>• Batata doce assada (100g)</li>
                          <li>• Brócolis no vapor</li>
                        </ul>
                      </div>
                      <div className="bg-pink-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-pink-800 mb-2">Jantar</h5>
                        <ul className="text-sm text-pink-700 space-y-1">
                          <li>• Peito de peru (150g)</li>
                          <li>• Sopa de legumes</li>
                          <li>• Salada de folhas verdes</li>
                          <li>• Chá detox</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-pink-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-pink-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-pink-800 mb-2">HIIT (3x semana)</h5>
                        <ul className="text-sm text-pink-700 space-y-1">
                          <li>• Aquecimento: 5 min</li>
                          <li>• Burpees: 4x30s</li>
                          <li>• Mountain climbers: 4x30s</li>
                          <li>• Jump squats: 4x30s</li>
                          <li>• Descanso: 30s entre séries</li>
                        </ul>
                      </div>
                      <div className="bg-pink-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-pink-800 mb-2">Musculação (2x semana)</h5>
                        <ul className="text-sm text-pink-700 space-y-1">
                          <li>• Agachamento: 4x15</li>
                          <li>• Flexão: 4x12</li>
                          <li>• Prancha lateral: 3x45s</li>
                          <li>• Abdominais: 4x20</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Target className="w-6 h-6 text-pink-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-pink-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-pink-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-pink-700 space-y-1">
                          <li>• Perder 3-4kg</li>
                          <li>• Aumentar resistência</li>
                          <li>• Reduzir 3cm na cintura</li>
                          <li>• Melhorar força</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Resultados Esperados</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Definição muscular</li>
                          <li>• Metabolismo acelerado</li>
                          <li>• Mais energia</li>
                          <li>• Autoestima elevada</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mês 3 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white p-6">
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Mês 3 - Consolidação</h3>
                    <p className="text-red-100">Mantendo resultados e criando hábitos duradouros</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Alimentação */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Utensils className="w-6 h-6 text-red-500 mr-2" />
                      <h4 className="text-xl font-semibold">Alimentação</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Plano Flexível</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• 80% alimentação saudável</li>
                          <li>• 20% flexibilidade social</li>
                          <li>• Controle de porções</li>
                          <li>• Hidratação constante</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Receitas Especiais</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Smoothie detox matinal</li>
                          <li>• Salada power completa</li>
                          <li>• Peixe com legumes</li>
                          <li>• Sobremesas fit</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Treino */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Dumbbell className="w-6 h-6 text-red-500 mr-2" />
                      <h4 className="text-xl font-semibold">Treino</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Treino Avançado</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• HIIT intenso: 4x semana</li>
                          <li>• Musculação: 3x semana</li>
                          <li>• Cardio: 2x semana</li>
                          <li>• Yoga/Pilates: 1x semana</li>
                        </ul>
                      </div>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Variações</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Natação</li>
                          <li>• Dança</li>
                          <li>• Corrida</li>
                          <li>• Esportes</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Objetivos */}
                  <div>
                    <div className="flex items-center mb-4">
                      <Target className="w-6 h-6 text-red-500 mr-2" />
                      <h4 className="text-xl font-semibold">Objetivos</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-red-800 mb-2">Meta do Mês</h5>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Manter peso ideal</li>
                          <li>• Tonificar músculos</li>
                          <li>• Estilo de vida saudável</li>
                          <li>• Autoconfiança máxima</li>
                        </ul>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h5 className="font-semibold text-green-800 mb-2">Transformação Total</h5>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• 8-12kg perdidos</li>
                          <li>• Corpo definido</li>
                          <li>• Saúde otimizada</li>
                          <li>• Hábitos consolidados</li>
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
            <h3 className="text-2xl font-bold text-center mb-8">Histórias de Sucesso</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1594736797933-d0d3dc2d7d8a?w=200&h=200&fit=crop&crop=face" 
                  alt="Transformação Maria"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-semibold mb-2">Maria, 32 anos</h4>
                <p className="text-gray-600 text-sm">"Perdi 15kg em 3 meses seguindo o plano. Nunca me senti tão bem!"</p>
                <div className="flex justify-center mt-2">
                  {[1,2,3,4,5].map(i => (
                    <CheckCircle key={i} className="w-4 h-4 text-green-500" />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" 
                  alt="Transformação João"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="font-semibold mb-2">João, 28 anos</h4>
                <p className="text-gray-600 text-sm">"O plano é realista e funciona. Mudou completamente minha relação com a comida."</p>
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