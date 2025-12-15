import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ahmad Fauzi',
    role: 'Orang Tua Santri',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    content: 'Alhamdulillah, anak saya berkembang sangat baik di Binar Cahaya. Hafalannya meningkat pesat dan akhlaknya juga semakin baik.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Siti Rahmawati',
    role: 'Donatur',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150',
    content: 'Sangat senang bisa berkontribusi untuk pendidikan Al-Qur\'an. Laporannya transparan dan kegiatan yayasan sangat bermanfaat.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Muhammad Rizki',
    role: 'Alumni Santri',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
    content: 'Berkat bimbingan ustadz-ustadzah di Binar Cahaya, saya berhasil menyelesaikan 30 juz dan sekarang menjadi guru ngaji.',
    rating: 5,
  },
];

export default function TestimonialSection() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {testimonials.map((testimonial) => (
        <div
          key={testimonial.id}
          className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300"
        >
          <div className="flex items-center mb-4">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-16 h-16 rounded-full object-cover mr-4"
            />
            <div>
              <h4 className="font-bold text-[#1B2B1A]">{testimonial.name}</h4>
              <p className="text-sm text-gray-600">{testimonial.role}</p>
            </div>
          </div>

          <div className="flex mb-3">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#FFC400] text-[#FFC400]" />
            ))}
          </div>

          <p className="text-gray-700 leading-relaxed italic">
            "{testimonial.content}"
          </p>
        </div>
      ))}
    </div>
  );
}
