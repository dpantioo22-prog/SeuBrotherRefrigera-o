import React from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Clock, User, Phone, MessageSquare, Send, MapPin } from 'lucide-react';
import type { ScheduleForm } from '../types';

const serviceOptions = [
  'Instalação Split',
  'Instalação ACJ',
  'Manutenção Preventiva',
  'Limpeza & Higienização',
  'Reparo / Conserto',
  'Recarga de Gás',
  'Outro',
];

const WHATSAPP_NUMBER = '5521988886692';

export default function Scheduling() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ScheduleForm>();

  const onSubmit = (data: ScheduleForm) => {
    const address = [
      data.street,
      data.number,
      data.complement,
      data.neighborhood,
      data.city,
    ]
      .filter(Boolean)
      .join(', ');

    const msg = [
      `Olá! Gostaria de agendar um serviço.`,
      ``,
      `*Nome:* ${data.name}`,
      `*Telefone:* ${data.phone}`,
      `*Serviço:* ${data.service}`,
      `*Data preferida:* ${data.date}`,
      `*Horário preferido:* ${data.time}`,
      `*Endereço:* ${address}`,
      data.notes ? `*Observações:* ${data.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    reset();
  };

  return (
    <section id="agendar" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <p className="text-center text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Fácil e rápido</p>
        <h2 className="section-title">Agendar Serviço</h2>
        <p className="section-subtitle">
          Preencha o formulário e entraremos em contato pelo WhatsApp para confirmar o agendamento.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gray-50 rounded-2xl p-6 md:p-10 shadow-sm border border-gray-100 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                <span className="flex items-center gap-1.5"><User size={14} /> Nome completo</span>
              </label>
              <input
                {...register('name', { required: 'Informe seu nome' })}
                placeholder="Seu nome"
                className="input-field"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                <span className="flex items-center gap-1.5"><Phone size={14} /> WhatsApp / Telefone</span>
              </label>
              <input
                {...register('phone', { required: 'Informe seu telefone' })}
                placeholder="(21) 99999-9999"
                className="input-field"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Tipo de serviço</label>
            <select
              {...register('service', { required: 'Selecione o serviço' })}
              className="input-field"
              defaultValue=""
            >
              <option value="" disabled>Selecione um serviço...</option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                <span className="flex items-center gap-1.5"><Calendar size={14} /> Data preferida</span>
              </label>
              <input
                type="date"
                {...register('date', { required: 'Selecione uma data' })}
                className="input-field"
                min={new Date().toISOString().split('T')[0]}
              />
              {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                <span className="flex items-center gap-1.5"><Clock size={14} /> Horário preferido</span>
              </label>
              <select {...register('time', { required: 'Selecione um horário' })} className="input-field" defaultValue="">
                <option value="" disabled>Selecione...</option>
                <option>Manhã (8h - 12h)</option>
                <option>Tarde (12h - 17h)</option>
                <option>Noite (17h - 19h)</option>
              </select>
              {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-5">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-4">
              <MapPin size={15} className="text-blue-600" /> Endereço de atendimento
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              <div className="col-span-2 sm:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Rua / Logradouro</label>
                <input
                  {...register('street', { required: 'Informe a rua' })}
                  placeholder="Nome da rua, avenida..."
                  className="input-field"
                />
                {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street.message}</p>}
              </div>

              <div className="col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Número</label>
                <input
                  {...register('number', { required: 'Informe o número' })}
                  placeholder="Nº"
                  className="input-field"
                />
                {errors.number && <p className="text-red-500 text-xs mt-1">{errors.number.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Complemento</label>
                <input
                  {...register('complement')}
                  placeholder="Apto, bloco... (opcional)"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bairro</label>
                <input
                  {...register('neighborhood', { required: 'Informe o bairro' })}
                  placeholder="Bairro"
                  className="input-field"
                />
                {errors.neighborhood && <p className="text-red-500 text-xs mt-1">{errors.neighborhood.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Cidade</label>
                <input
                  {...register('city', { required: 'Informe a cidade' })}
                  placeholder="Cidade"
                  className="input-field"
                />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              <span className="flex items-center gap-1.5"><MessageSquare size={14} /> Observações (opcional)</span>
            </label>
            <textarea
              {...register('notes')}
              rows={3}
              placeholder="Descreva o problema ou alguma informação adicional..."
              className="input-field resize-none"
            />
          </div>

          <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 text-base">
            <Send size={18} />
            Solicitar Agendamento via WhatsApp
          </button>

          <p className="text-center text-xs text-gray-400">
            Você será redirecionado para o WhatsApp com a mensagem pronta.
          </p>
        </form>
      </div>
    </section>
  );
}
