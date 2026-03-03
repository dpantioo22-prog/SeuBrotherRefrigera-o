import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Star, User, Send } from 'lucide-react';
import type { Review } from '../types';

const STORAGE_KEY = 'sbr_reviews';

const defaultReviews: Review[] = [
  { id: '1', name: 'Maria Silva', rating: 5, comment: 'Serviço excelente! O técnico foi muito educado e resolveu o problema rapidinho. Super indico!', date: '2026-01-15' },
  { id: '2', name: 'João Pereira', rating: 5, comment: 'Instalaram meu Split em menos de 2 horas. Preço justo e trabalho caprichado. Voltarei sempre!', date: '2026-01-28' },
  { id: '3', name: 'Ana Rodrigues', rating: 4, comment: 'Fizeram a limpeza do meu ar-condicionado e ficou novinho. Atendimento nota 10.', date: '2026-02-10' },
];

interface ReviewForm {
  name: string;
  rating: number;
  comment: string;
}

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          className="transition-transform hover:scale-110"
        >
          <Star
            size={28}
            className={`transition-colors ${(hovered || value) >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        </button>
      ))}
    </div>
  );
}

function StarDisplay({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={14} className={`${value >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultReviews;
    } catch {
      return defaultReviews;
    }
  });
  const [ratingValue, setRatingValue] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<ReviewForm>();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const avg = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '0';

  const onSubmit = (data: ReviewForm) => {
    if (ratingValue === 0) return;
    const newReview: Review = {
      id: Date.now().toString(),
      name: data.name,
      rating: ratingValue,
      comment: data.comment,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews((prev) => [newReview, ...prev]);
    reset();
    setRatingValue(0);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="avaliacoes" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <p className="text-center text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">O que dizem</p>
        <h2 className="section-title">Avaliações</h2>

        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="text-center bg-blue-50 rounded-2xl px-8 py-4">
            <p className="text-5xl font-extrabold text-blue-700">{avg}</p>
            <StarDisplay value={Math.round(Number(avg))} />
            <p className="text-gray-500 text-xs mt-1">{reviews.length} avaliações</p>
          </div>
        </div>

        <div className="grid gap-4 mb-12">
          {reviews.map((r) => (
            <div key={r.id} className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="bg-blue-100 w-9 h-9 rounded-full flex items-center justify-center">
                    <User size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{r.name}</p>
                    <p className="text-gray-400 text-xs">{new Date(r.date + 'T00:00:00').toLocaleDateString('pt-BR')}</p>
                  </div>
                </div>
                <StarDisplay value={r.rating} />
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{r.comment}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 md:p-8">
          <h3 className="font-bold text-gray-900 text-lg mb-5">Deixe sua avaliação</h3>
          {submitted && (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 mb-4 text-sm font-medium">
              Obrigado pela sua avaliação!
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Seu nome</label>
              <input
                {...register('name', { required: 'Informe seu nome' })}
                placeholder="Nome"
                className="input-field"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nota</label>
              <StarRating value={ratingValue} onChange={(v) => { setRatingValue(v); setValue('rating', v); }} />
              {ratingValue === 0 && <p className="text-gray-400 text-xs mt-1">Selecione uma nota</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Comentário</label>
              <textarea
                {...register('comment', { required: 'Escreva um comentário' })}
                rows={3}
                placeholder="Conte sua experiência..."
                className="input-field resize-none"
              />
              {errors.comment && <p className="text-red-500 text-xs mt-1">{errors.comment.message}</p>}
            </div>

            <button type="submit" className="btn-primary flex items-center gap-2">
              <Send size={16} />
              Enviar Avaliação
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
