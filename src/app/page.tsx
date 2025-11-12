"use client"

import Link from "next/link"
import { Target, TrendingUp, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">NutriPlan Pro</h1>
            <p className="text-xl text-gray-600">Transforme seu corpo com planos personalizados</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Qual é o seu objetivo?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Escolha seu objetivo e receba um plano completo com treinos, alimentação e acompanhamento mensal
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Emagrecer */}
            <Link href="/emagrecer" className="group">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group-hover:scale-105">
                <div className="h-64 bg-gradient-to-br from-red-400 to-pink-500 relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center" 
                    alt="Pessoa fazendo exercício para emagrecer"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Target className="w-8 h-8 text-white mb-2" />
                    <h3 className="text-2xl font-bold text-white">Emagrecer</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Perca peso de forma saudável com planos alimentares e treinos específicos
                  </p>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li>• Déficit calórico controlado</li>
                    <li>• Treinos HIIT e cardio</li>
                    <li>• Receitas saudáveis</li>
                    <li>• Acompanhamento semanal</li>
                  </ul>
                  <div className="mt-6 bg-red-50 text-red-600 px-4 py-2 rounded-lg text-center font-semibold">
                    Começar Jornada
                  </div>
                </div>
              </div>
            </Link>

            {/* Engordar */}
            <Link href="/engordar" className="group">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group-hover:scale-105">
                <div className="h-64 bg-gradient-to-br from-blue-400 to-cyan-500 relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop&crop=center" 
                    alt="Alimentação saudável para ganhar peso"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <TrendingUp className="w-8 h-8 text-white mb-2" />
                    <h3 className="text-2xl font-bold text-white">Engordar</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Ganhe peso de forma saudável com superávit calórico balanceado
                  </p>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li>• Superávit calórico saudável</li>
                    <li>• Treinos de força</li>
                    <li>• Refeições hipercalóricas</li>
                    <li>• Suplementação orientada</li>
                  </ul>
                  <div className="mt-6 bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-center font-semibold">
                    Começar Jornada
                  </div>
                </div>
              </div>
            </Link>

            {/* Ganhar Massa Muscular */}
            <Link href="/massa-muscular" className="group">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group-hover:scale-105">
                <div className="h-64 bg-gradient-to-br from-emerald-400 to-green-500 relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop&crop=center" 
                    alt="Pessoa treinando para ganhar massa muscular"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Zap className="w-8 h-8 text-white mb-2" />
                    <h3 className="text-2xl font-bold text-white">Massa Muscular</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Desenvolva músculos com treinos intensos e alimentação rica em proteínas
                  </p>
                  <ul className="space-y-2 text-sm text-gray-500">
                    <li>• Treinos de hipertrofia</li>
                    <li>• Alta ingestão proteica</li>
                    <li>• Periodização avançada</li>
                    <li>• Recuperação otimizada</li>
                  </ul>
                  <div className="mt-6 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-lg text-center font-semibold">
                    Começar Jornada
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Por que escolher o NutriPlan Pro?
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Planos Personalizados</h3>
              <p className="text-gray-600">Cada plano é adaptado ao seu objetivo específico e estilo de vida</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Progressão Mensal</h3>
              <p className="text-gray-600">Acompanhe sua evolução com planos que se adaptam ao seu progresso</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Resultados Reais</h3>
              <p className="text-gray-600">Métodos comprovados cientificamente para resultados duradouros</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}