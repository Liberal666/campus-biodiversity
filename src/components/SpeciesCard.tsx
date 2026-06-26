import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Species } from '../types';
import { TreePine, Bird, Shield, AlertTriangle, Leaf } from 'lucide-react';

interface SpeciesCardProps {
  species: Species;
}

const statusConfig = {
  common: { label: '常见', color: 'bg-green-100 text-green-700', icon: null },
  rare: { label: '稀有', color: 'bg-amber-100 text-amber-700', icon: AlertTriangle },
  protected: { label: '保护', color: 'bg-red-100 text-red-700', icon: Shield },
};

export default function SpeciesCard({ species }: SpeciesCardProps) {
  const [imgError, setImgError] = useState(false);
  const status = statusConfig[species.status];
  const StatusIcon = status.icon;

  return (
    <Link
      to={`/detail/${species.id}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-stone-100"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-forest-100 to-forest-200">
        {!imgError ? (
          <img
            src={species.images[0]}
            alt={species.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            {species.type === 'plant' ? (
              <TreePine className="w-16 h-16 text-forest-400" />
            ) : (
              <Bird className="w-16 h-16 text-forest-400" />
            )}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${status.color} backdrop-blur-sm bg-opacity-90`}>
            {StatusIcon && <StatusIcon className="w-3 h-3" />}
            {status.label}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-1.5 text-white/90 text-xs mb-1">
            {species.type === 'plant' ? (
              <TreePine className="w-3.5 h-3.5" />
            ) : (
              <Bird className="w-3.5 h-3.5" />
            )}
            <span>{species.category}</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-serif font-bold text-lg text-stone-800 group-hover:text-forest-700 transition-colors">
              {species.name}
            </h3>
            <p className="text-xs text-stone-400 italic">{species.latinName}</p>
          </div>
        </div>
        <p className="text-sm text-stone-500 line-clamp-2 leading-relaxed">
          {species.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {species.characteristics.slice(0, 3).map((c, i) => (
            <span
              key={i}
              className="text-xs px-2 py-0.5 bg-forest-50 text-forest-600 rounded-full"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
