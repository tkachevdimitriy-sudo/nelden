import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { contactInfo } from '../mockData';
import * as Icons from 'lucide-react';
import { useToast } from '../hooks/use-toast';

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
    // Mock form submission
    console.log('Form submitted:', formData);
    toast({
      title: 'Заявка отправлена!',
      description: 'Мы свяжемся с вами в ближайшее время.',
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-[#F5F7F9]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2A5C5C] mb-4 relative inline-block">
            Связаться с нами
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-[#3D8383] translate-y-4"></span>
          </h2>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          {contactInfo.map((info) => {
            const IconComponent = Icons[info.icon];
            return (
              <Card 
                key={info.id} 
                className="p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-[#3D8383]"
              >
                <div className="w-16 h-16 bg-[#3D8383] rounded-full flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#2A5C5C] mb-4">{info.title}</h3>
                {info.link ? (
                  <a 
                    href={info.link} 
                    className="text-gray-700 hover:text-[#3D8383] transition-colors font-medium"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-gray-700 font-medium">{info.content}</p>
                )}
              </Card>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 md:p-12">
            <h3 className="text-2xl font-bold text-[#2A5C5C] mb-8 text-center">
              Заполните форму для консультации
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-700 font-semibold mb-2">Имя *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border-gray-300 focus:border-[#3D8383] focus:ring-[#3D8383]"
                  placeholder="Ваше имя"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="email" className="text-gray-700 font-semibold mb-2">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border-gray-300 focus:border-[#3D8383] focus:ring-[#3D8383]"
                    placeholder="example@email.com"
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone" className="text-gray-700 font-semibold mb-2">Телефон</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border-gray-300 focus:border-[#3D8383] focus:ring-[#3D8383]"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="message" className="text-gray-700 font-semibold mb-2">Сообщение</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="border-gray-300 focus:border-[#3D8383] focus:ring-[#3D8383] resize-none"
                  placeholder="Расскажите о вашем проекте..."
                />
              </div>
              
              <Button 
                type="submit"
                size="lg"
                className="w-full bg-[#3D8383] hover:bg-[#2A5C5C] text-white py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all uppercase tracking-wide"
              >
                Отправить запрос
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};
