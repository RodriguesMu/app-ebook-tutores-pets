"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Calendar, Syringe, Pill } from "lucide-react"

interface ReminderFormProps {
  pets: Array<{ id: number; name: string }>
  onAddReminder: (reminder: any) => void
}

export function ReminderForm({ pets, onAddReminder }: ReminderFormProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    type: "",
    pet: "",
    title: "",
    date: ""
  })

  const reminderTypes = [
    { value: "vaccine", label: "Vacina", icon: Syringe },
    { value: "appointment", label: "Consulta", icon: Calendar },
    { value: "medication", label: "Medicamento", icon: Pill }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedType = reminderTypes.find(t => t.value === formData.type)
    const newReminder = {
      type: formData.type,
      pet: formData.pet,
      title: formData.title,
      date: new Date(formData.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }),
      icon: selectedType?.icon || Calendar
    }
    onAddReminder(newReminder)
    setOpen(false)
    setFormData({ type: "", pet: "", title: "", date: "" })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
          <Plus className="w-4 h-4 mr-2" />
          Criar Novo Lembrete
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Criar Lembrete</DialogTitle>
          <DialogDescription>
            Configure um novo lembrete para não esquecer dos cuidados importantes
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="pet">Pet</Label>
            <Select value={formData.pet} onValueChange={(value) => setFormData({ ...formData, pet: value })} required>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o pet" />
              </SelectTrigger>
              <SelectContent>
                {pets.map((pet) => (
                  <SelectItem key={pet.id} value={pet.name}>
                    {pet.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Tipo de Lembrete</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })} required>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                {reminderTypes.map((type) => {
                  const Icon = type.icon
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Descrição</Label>
            <Input
              id="title"
              placeholder="Ex: Vacina Antirrábica, Consulta de Rotina..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Data</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              Criar Lembrete
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
