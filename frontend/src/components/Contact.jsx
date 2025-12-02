import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { contactInfo } from '../mockData';
import * as Icons from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { Send } from 'lucide-react';

export const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: 'Заявка отправлена!',
      description: 'Мы свяжемся с вами в ближайшее время.',
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F7F9] via-white to-[#F5F7F9]"></div>
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1648142375707-03918153f53e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwYm90dGxpbmd8ZW58MHx8fHwxNzY0NjY0NTU1fDA&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#6FC0C0]/10 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#3D8383]/10 rounded-full filter blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block mb-4 px-6 py-2 bg-[#3D8383]/10 rounded-full">
            <span className="text-[#3D8383] font-bold text-sm uppercase tracking-widest">Get in Touch</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-[#2A5C5C] mb-6 relative inline-block">
            Связаться с нами
            <span className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-1.5 bg-gradient-to-r from-transparent via-[#3D8383] to-transparent"></span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-8 leading-relaxed">
            Готовы обсудить ваш проект? Свяжитесь с нами удобным способом
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 max-w-6xl mx-auto">
          {contactInfo.map((info, index) => {
            const IconComponent = Icons[info.icon];
            return (
              <Card 
                key={info.id} 
                className="contact-card p-10 text-center hover:shadow-2xl transition-all duration-500 group relative overflow-hidden border-0"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#3D8383] to-[#2A5C5C] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#3D8383] to-[#2A5C5C] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#2A5C5C] mb-4 group-hover:text-white transition-colors">{info.title}</h3>
                  {info.link ? (
                    <a 
                      href={info.link} 
                      className="text-gray-700 hover:text-[#3D8383] group-hover:text-white transition-colors font-semibold text-lg"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-gray-700 group-hover:text-white transition-colors font-semibold text-lg">{info.content}</p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 md:p-16 shadow-2xl border-0 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#3D8383] via-[#6FC0C0] to-[#3D8383]"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-black text-[#2A5C5C] mb-3 text-center">
                Заполните форму для консультации
              </h3>
              <p className="text-gray-600 text-center mb-10 text-lg">
                Наши специалисты свяжутся с вами в течение 24 часов
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <Label htmlFor="name" className="text-gray-700 font-bold mb-3 text-lg">Имя *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-2 border-gray-200 focus:border-[#3D8383] focus:ring-4 focus:ring-[#3D8383]/10 transition-all py-6 text-lg rounded-xl"
                    placeholder="Ваше имя"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <Label htmlFor="email" className="text-gray-700 font-bold mb-3 text-lg">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-2 border-gray-200 focus:border-[#3D8383] focus:ring-4 focus:ring-[#3D8383]/10 transition-all py-6 text-lg rounded-xl"
                      placeholder="example@email.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="text-gray-700 font-bold mb-3 text-lg">Телефон</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="border-2 border-gray-200 focus:border-[#3D8383] focus:ring-4 focus:ring-[#3D8383]/10 transition-all py-6 text-lg rounded-xl"
                      placeholder="+7 (___) ___-__-__"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="message" className="text-gray-700 font-bold mb-3 text-lg">Сообщение</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="border-2 border-gray-200 focus:border-[#3D8383] focus:ring-4 focus:ring-[#3D8383]/10 transition-all resize-none text-lg rounded-xl"
                    placeholder="Расскажите о вашем проекте..."
                  />
                </div>
                
                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-[#3D8383] to-[#2A5C5C] hover:from-[#2A5C5C] hover:to-[#3D8383] text-white py-8 text-xl font-black shadow-2xl hover:shadow-3xl transition-all uppercase tracking-wider group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Отправить запрос
                    <Send className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {/* Shine effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                </Button>
              </form>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
