"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PetForm } from "@/components/pet-form"
import { ReminderForm } from "@/components/reminder-form"
import { 
  PawPrint, 
  Heart, 
  Calendar, 
  Bell, 
  BookOpen, 
  Search,
  Syringe,
  Pill,
  Utensils,
  Activity,
  Brain,
  Shield
} from "lucide-react"

export default function PetCareApp() {
  const [selectedCategory, setSelectedCategory] = useState("saude")
  const [searchTerm, setSearchTerm] = useState("")
  const [pets, setPets] = useState([
    { id: 1, name: "Rex", breed: "Golden Retriever", age: 3, avatar: "🐕", weight: "28" },
    { id: 2, name: "Mia", breed: "Persa", age: 2, avatar: "🐱", weight: "4" }
  ])
  const [reminders, setReminders] = useState([
    { type: "vaccine", pet: "Rex", title: "Vacina Antirrábica", date: "15 Mai 2024", icon: Syringe },
    { type: "appointment", pet: "Mia", title: "Consulta de Rotina", date: "20 Mai 2024", icon: Calendar },
    { type: "medication", pet: "Rex", title: "Vermífugo", date: "25 Mai 2024", icon: Pill }
  ])

  const categories = [
    { id: "saude", name: "Saúde", icon: Heart, color: "from-red-400 to-pink-600" },
    { id: "alimentacao", name: "Alimentação", icon: Utensils, color: "from-orange-400 to-amber-600" },
    { id: "comportamento", name: "Comportamento", icon: Brain, color: "from-purple-400 to-indigo-600" },
    { id: "prevencao", name: "Prevenção", icon: Shield, color: "from-green-400 to-emerald-600" }
  ]

  const faqByCategory = {
    saude: [
      { q: "Quando devo levar meu pet ao veterinário?", a: "Leve seu pet ao veterinário pelo menos uma vez ao ano para check-up, ou imediatamente se notar sintomas como vômito, diarreia persistente, perda de apetite ou comportamento anormal." },
      { q: "Quais são os sinais de que meu pet está doente?", a: "Fique atento a: perda de apetite, letargia, vômitos, diarreia, tosse, espirros, dificuldade para respirar, mudanças no comportamento ou feridas." },
      { q: "Com que frequência devo vacinar meu pet?", a: "Filhotes precisam de vacinas múltiplas. Adultos geralmente precisam de reforços anuais. Consulte seu veterinário para um calendário personalizado." },
      { q: "O que fazer em caso de emergência?", a: "Mantenha a calma, entre em contato imediatamente com seu veterinário ou clínica de emergência 24h. Tenha sempre os números de emergência salvos." },
      { q: "Como identificar dor no meu pet?", a: "Sinais incluem: vocalização excessiva, mudança de comportamento, relutância em se mover, respiração ofegante, perda de apetite e isolamento." }
    ],
    alimentacao: [
      { q: "Qual a quantidade ideal de ração para meu pet?", a: "Depende do peso, idade e nível de atividade. Siga as orientações da embalagem e consulte seu veterinário para ajustes personalizados." },
      { q: "Posso dar comida caseira para meu pet?", a: "Sim, mas deve ser balanceada e preparada com orientação veterinária. Evite alimentos tóxicos como chocolate, cebola, alho e uvas." },
      { q: "Quantas vezes ao dia devo alimentar meu pet?", a: "Filhotes: 3-4 vezes/dia. Adultos: 2 vezes/dia. Idosos: pode variar, consulte o veterinário." },
      { q: "Meu pet pode comer frutas?", a: "Sim, algumas frutas são seguras como maçã (sem sementes), banana, melancia e morango. Evite uvas, abacate e frutas cítricas em excesso." },
      { q: "Como fazer a transição de ração?", a: "Faça gradualmente em 7-10 dias, misturando a nova ração com a antiga, aumentando a proporção da nova diariamente." }
    ],
    comportamento: [
      { q: "Por que meu cachorro late muito?", a: "Pode ser por tédio, ansiedade, alerta, medo ou busca de atenção. Identifique a causa e trabalhe com treinamento positivo." },
      { q: "Como ensinar comandos básicos?", a: "Use reforço positivo (petiscos e elogios), seja consistente, pratique diariamente em sessões curtas de 10-15 minutos." },
      { q: "Meu gato arranha os móveis, o que fazer?", a: "Forneça arranhadores adequados, use spray repelente nos móveis, apare as unhas regularmente e recompense quando usar o arranhador." },
      { q: "Como socializar meu pet?", a: "Exponha gradualmente a diferentes pessoas, animais e ambientes desde filhote. Sempre use reforço positivo e respeite o ritmo do animal." },
      { q: "Por que meu pet está agressivo?", a: "Pode ser medo, dor, proteção de recursos ou falta de socialização. Consulte um veterinário comportamentalista para avaliação adequada." }
    ],
    prevencao: [
      { q: "Como prevenir pulgas e carrapatos?", a: "Use produtos preventivos mensais (coleiras, pipetas ou comprimidos), mantenha o ambiente limpo e inspecione regularmente seu pet." },
      { q: "Qual a importância da castração?", a: "Previne doenças (câncer, infecções), controla população, reduz comportamentos indesejados e aumenta a expectativa de vida." },
      { q: "Como manter a higiene dental do meu pet?", a: "Escove os dentes 2-3 vezes por semana com pasta específica, ofereça brinquedos dentais e faça limpezas profissionais anuais." },
      { q: "Quando vermifugar meu pet?", a: "Filhotes: a cada 15 dias até 3 meses, depois mensalmente até 6 meses. Adultos: a cada 3-6 meses ou conforme orientação veterinária." },
      { q: "Como prevenir obesidade?", a: "Controle a quantidade de ração, evite petiscos em excesso, mantenha exercícios regulares e faça pesagens periódicas." }
    ]
  }

  const handleAddPet = (newPet: any) => {
    setPets([...pets, newPet])
  }

  const handleAddReminder = (newReminder: any) => {
    setReminders([...reminders, newReminder])
  }

  const filteredFAQ = faqByCategory[selectedCategory as keyof typeof faqByCategory].filter(
    item => item.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
            item.a.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  PetCare Pro
                </h1>
                <p className="text-sm text-gray-600">Cuidando do seu melhor amigo</p>
              </div>
            </div>
            <PetForm onAddPet={handleAddPet} />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <Activity className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="faq" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <BookOpen className="w-4 h-4 mr-2" />
              FAQ
            </TabsTrigger>
            <TabsTrigger value="pets" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <PawPrint className="w-4 h-4 mr-2" />
              Meus Pets
            </TabsTrigger>
            <TabsTrigger value="reminders" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white">
              <Bell className="w-4 h-4 mr-2" />
              Lembretes
            </TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat) => {
                const Icon = cat.icon
                return (
                  <Card key={cat.id} className="hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-3`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-lg">{cat.name}</CardTitle>
                      <CardDescription>Dicas e orientações</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="outline" className="w-full" onClick={() => setSelectedCategory(cat.id)}>
                        Ver Perguntas
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Próximos Eventos */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Próximos Compromissos
                </CardTitle>
                <CardDescription>Não perca nenhum cuidado importante</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {reminders.slice(0, 3).map((event, idx) => {
                  const Icon = event.icon
                  return (
                    <div key={idx} className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 hover:shadow-md transition-all">
                      <div className="bg-white p-3 rounded-lg">
                        <Icon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{event.title}</p>
                        <p className="text-sm text-gray-600">{event.pet}</p>
                      </div>
                      <Badge variant="outline" className="bg-white">{event.date}</Badge>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Meus Pets */}
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PawPrint className="w-5 h-5" />
                  Meus Pets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pets.map((pet) => (
                    <div key={pet.id} className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-all">
                      <div className="text-5xl">{pet.avatar}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900">{pet.name}</h3>
                        <p className="text-sm text-gray-600">{pet.breed}</p>
                        <p className="text-xs text-gray-500">{pet.age} anos • {pet.weight} kg</p>
                      </div>
                      <Button variant="outline" size="sm">Ver Perfil</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQ */}
          <TabsContent value="faq" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Perguntas Frequentes
                </CardTitle>
                <CardDescription>As perguntas mais comuns em consultórios veterinários</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Busca */}
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input 
                    placeholder="Buscar perguntas..." 
                    className="pl-10 bg-white" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {/* Categorias */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => {
                    const Icon = cat.icon
                    return (
                      <Button
                        key={cat.id}
                        variant={selectedCategory === cat.id ? "default" : "outline"}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={selectedCategory === cat.id ? `bg-gradient-to-r ${cat.color} hover:opacity-90` : ""}
                      >
                        <Icon className="w-4 h-4 mr-2" />
                        {cat.name}
                      </Button>
                    )
                  })}
                </div>

                <Separator />

                {/* Perguntas e Respostas */}
                <div className="space-y-4">
                  {filteredFAQ.length > 0 ? (
                    filteredFAQ.map((item, idx) => (
                      <Card key={idx} className="border border-gray-200 hover:shadow-lg transition-all">
                        <CardHeader>
                          <CardTitle className="text-base text-purple-700">{item.q}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-700 leading-relaxed">{item.a}</p>
                          <Button variant="link" className="mt-2 p-0 h-auto text-pink-600 hover:text-pink-700">
                            <BookOpen className="w-4 h-4 mr-1" />
                            Ver no eBook completo
                          </Button>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      Nenhuma pergunta encontrada. Tente outro termo de busca.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Meus Pets */}
          <TabsContent value="pets" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Cadastro de Pets</CardTitle>
                <CardDescription>Gerencie as informações dos seus pets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {pets.map((pet) => (
                  <Card key={pet.id} className="border border-gray-200">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="text-6xl">{pet.avatar}</div>
                        <div className="flex-1">
                          <CardTitle>{pet.name}</CardTitle>
                          <CardDescription>{pet.breed} • {pet.age} anos</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label className="text-xs text-gray-600">Última Consulta</Label>
                          <p className="font-semibold">10 Abr 2024</p>
                        </div>
                        <div>
                          <Label className="text-xs text-gray-600">Próxima Vacina</Label>
                          <p className="font-semibold">15 Mai 2024</p>
                        </div>
                        <div>
                          <Label className="text-xs text-gray-600">Peso Atual</Label>
                          <p className="font-semibold">{pet.weight} kg</p>
                        </div>
                      </div>
                      <Separator />
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1">
                          <Calendar className="w-4 h-4 mr-2" />
                          Agendar Consulta
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Pill className="w-4 h-4 mr-2" />
                          Adicionar Medicamento
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Lembretes */}
          <TabsContent value="reminders" className="space-y-6">
            <Card className="border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Lembretes e Notificações
                </CardTitle>
                <CardDescription>Configure alertas personalizados para não esquecer nada</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ReminderForm pets={pets} onAddReminder={handleAddReminder} />

                <Separator />

                <div className="space-y-3">
                  {reminders.map((event, idx) => {
                    const Icon = event.icon
                    return (
                      <div key={idx} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 bg-white hover:shadow-md transition-all">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${categories[idx % categories.length].color}`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{event.title}</p>
                          <p className="text-sm text-gray-600">{event.pet} • {event.date}</p>
                        </div>
                        <Button variant="ghost" size="sm">Editar</Button>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <PawPrint className="w-5 h-5 text-purple-600" />
              <p className="text-sm text-gray-600">PetCare Pro © 2024 - Cuidando com amor</p>
            </div>
            <div className="flex gap-4">
              <Button variant="link" className="text-purple-600 hover:text-purple-700">
                <BookOpen className="w-4 h-4 mr-2" />
                Acessar eBook Completo
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
