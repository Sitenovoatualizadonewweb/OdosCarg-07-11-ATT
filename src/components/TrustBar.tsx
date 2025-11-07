import { Shield, Users, Headset, MapPin } from 'lucide-react';

export default function TrustBar() {
  const features = [
    { icon: Shield, label: 'Entregas seguras' },
    { icon: Users, label: 'Equipe especializada' },
    { icon: Headset, label: 'Atendimento humano' },
    { icon: MapPin, label: 'Cobertura nacional' },
  ];

  return (
    <section className="bg-white py-12 border-b border-[#E6E9EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#008FE4]/10 flex items-center justify-center mb-4">
                <feature.icon className="text-[#008FE4]" size={28} />
              </div>
              <span className="font-semibold text-[#012865]">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
